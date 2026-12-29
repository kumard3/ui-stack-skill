#!/usr/bin/env node
// Screenshots a page and reports low contrast, sideways scroll, fonts that did not load,
// off-grid spacing and small tap targets. Needs Node 22+ and Chrome. No packages.
// Opens only the user's own page: a local file or localhost.
//   node check.mjs <localhost url|file.html> [--out dir] [--widths 390,768,1440]
//   node check.mjs --self-test
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].find((p) => p && existsSync(p));

const isLocal = (address) => {
  const { protocol, hostname } = new URL(address);
  return protocol === "file:" ? !hostname : /^https?:$/.test(protocol) && /^(localhost|.+\.localhost|127\.0\.0\.1|\[::1\])$/.test(hostname);
};

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function inspect(width) {
  const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  const lum = (c) => {
    const [r, g, b] = c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const background = (el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== "none") return null;
      layers.unshift(rgba(style.backgroundColor));
    }
    return layers.reduce((under, layer) => over(layer, under), [255, 255, 255]);
  };
  const name = (el) => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/)[0] : "");

  const out = { contrast: [], overflow: null, fonts: [], notLoaded: [], spacing: [], tap: [], tiny: [], imageBackgrounds: 0 };
  const loaded = new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/["']/g, "")));
  const system = /^(system-ui|ui-|-apple-system|BlinkMacSystemFont|serif|sans-serif|monospace|cursive|Arial|Helvetica|Times|Georgia|Menlo|Courier$)/;
  const families = new Set();
  const spacing = new Map();

  for (const el of document.body.querySelectorAll("*")) {
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (!box.width || !box.height || style.visibility === "hidden" || el.closest("svg, [aria-hidden=true]")) continue;

    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    if (text) {
      const family = style.fontFamily.split(",")[0].replace(/["']/g, "").trim();
      families.add(family);
      const size = parseFloat(style.fontSize);
      if (size < 12) out.tiny.push(`${name(el)} ${size}px "${text.slice(0, 30)}"`);
      const bg = background(el);
      if (!bg) out.imageBackgrounds++;
      else {
        const fg = over(rgba(style.color), bg);
        const ratio = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
        const need = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
        if (ratio < need) out.contrast.push(`${name(el)} ${ratio.toFixed(2)} (needs ${need}) "${text.slice(0, 30)}"`);
      }
    }

    for (const prop of ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "marginTop", "marginBottom", "rowGap", "columnGap"]) {
      const css = prop.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
      if (el.computedStyleMap().get(css)?.toString() === "auto") continue;
      const v = Math.abs(parseFloat(style[prop]));
      if (v > 2 && Math.abs(v - Math.round(v / 4) * 4) > 0.5) spacing.set(Math.round(v * 10) / 10, name(el));
    }
    if (el.matches("button, input:not([type=hidden]), select") && (box.height < 40 || box.width < 40))
      out.tap.push(`${name(el)} ${Math.round(box.width)}x${Math.round(box.height)}`);
  }

  out.fonts = [...families];
  out.notLoaded = out.fonts.filter((f) => !system.test(f) && !loaded.has(f));
  out.spacing = [...spacing].map(([v, where]) => `${v}px on ${where}`);
  if (document.documentElement.scrollWidth > width) out.overflow = `page is ${document.documentElement.scrollWidth}px wide`;
  if (innerWidth > width) out.overflow = `page lays out ${innerWidth}px wide: add <meta name="viewport" content="width=device-width, initial-scale=1">`;
  return out;
}

async function run(target, widths, outDir) {
  if (!CHROME) throw new Error("Chrome not found. Set CHROME_PATH to its program file.");
  const profile = mkdtempSync(join(tmpdir(), "ui-check-"));
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "--disable-gpu", "--disable-background-networking", "--disable-component-update", "--disable-extensions", "about:blank"], { stdio: "ignore" });
  try {
    const portFile = join(profile, "DevToolsActivePort");
    for (let i = 0; i < 600 && !(existsSync(portFile) && readFileSync(portFile, "utf8").includes("\n")); i++) await sleep(100);
    if (!existsSync(portFile)) throw new Error("Chrome did not start in 60 seconds. Check CHROME_PATH.");
    const port = readFileSync(portFile, "utf8").split("\n")[0];
    const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((ok, fail) => ((socket.onopen = ok), (socket.onerror = fail)));
    let id = 0;
    const waiting = new Map();
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      waiting.get(message.id)?.(message);
    };
    const send = (method, params = {}) =>
      new Promise((ok, fail) => {
        waiting.set(++id, (m) => (m.error ? fail(new Error(`${method}: ${m.error.message}`)) : ok(m.result)));
        socket.send(JSON.stringify({ id, method, params }));
      });
    const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;

    const results = {};
    mkdirSync(outDir, { recursive: true });
    for (const width of widths) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 700 });
      const nav = await send("Page.navigate", { url: target });
      if (nav.errorText) throw new Error(`cannot open ${target}: ${nav.errorText}`);
      await sleep(300);
      await evaluate(`new Promise(done => document.readyState === "complete" ? done() : addEventListener("load", done)).then(() => document.fonts.ready).then(() => true)`);
      await sleep(700);
      const landed = await evaluate("location.href");
      if (!isLocal(landed)) throw new Error(`${target} led to ${landed}, which is not a local page`);
      results[width] = await evaluate(`(${inspect})(${width})`);
      const { cssContentSize } = await send("Page.getLayoutMetrics");
      const shot = await send("Page.captureScreenshot", { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.ceil(cssContentSize.height), scale: 1 } });
      writeFileSync(join(outDir, `${width}.png`), Buffer.from(shot.data, "base64"));
    }
    socket.close();
    return results;
  } finally {
    chrome.kill();
  }
}

function report(results, outDir) {
  let bad = 0;
  for (const [width, r] of Object.entries(results)) {
    console.log(`\n== ${width}px  screenshot: ${join(outDir, `${width}.png`)}`);
    console.log(`fonts: ${r.fonts.join(", ")}`);
    const list = (label, items, fail) => {
      if (!items.length) return;
      if (fail) bad += items.length;
      console.log(`${fail ? "FIX" : "look"} ${label} (${items.length})`);
      for (const item of items.slice(0, 12)) console.log(`  ${item}`);
    };
    list("sideways scroll", r.overflow ? [r.overflow] : [], true);
    list("contrast", r.contrast, true);
    list("font not loaded as a web font", r.notLoaded, true);
    list("spacing off the 4px grid", r.spacing, false);
    list("text under 12px", r.tiny, false);
    list("tap target under 40px", width < 700 ? r.tap : [], false);
    if (r.imageBackgrounds) console.log(`look ${r.imageBackgrounds} text elements sit on an image or gradient: check contrast by eye`);
  }
  console.log(bad ? `\n${bad} to fix` : "\nnothing to fix. Now open the screenshots and look at them.");
  return bad;
}

async function selfTest() {
  const assert = (await import("node:assert")).default;
  for (const own of ["http://localhost:3000/a", "https://shop.localhost", "http://127.0.0.1:8080", "http://[::1]:5173", "file:///tmp/a.html"]) assert.ok(isLocal(own), own);
  for (const other of ["https://example.com", "http://localhost.example.com", "http://localhost@example.com", "http://127.0.0.1.example.com", "file://server/a.html"]) assert.ok(!isLocal(other), other);
  const dir = mkdtempSync(join(tmpdir(), "ui-check-test-"));
  const file = join(dir, "bad.html");
  writeFileSync(file, `<!doctype html><body style="margin:0;background:#fff"><p style="color:#aaa;padding:13px;font-family:'Nope Sans'">faint</p><div style="width:900px;height:8px"></div><button style="height:20px">x</button>`);
  const r = (await run(pathToFileURL(file).href, [390], dir))[390];
  assert.equal(r.contrast.length, 1);
  assert.ok(r.overflow);
  assert.deepEqual(r.notLoaded, ["Nope Sans"]);
  assert.ok(r.spacing.some((s) => s.startsWith("13px")));
  assert.equal(r.tap.length, 1);
  assert.ok(existsSync(join(dir, "390.png")));
  console.log("self test ok");
}

const args = process.argv.slice(2);
const option = (flag, fallback) => (args.includes(flag) ? args.splice(args.indexOf(flag), 2)[1] : fallback);
const outDir = resolve(option("--out", "ui-check"));
const widths = option("--widths", "390,768,1440").split(",").map(Number);

if (args[0] === "--self-test") await selfTest();
else if (!args[0]) {
  console.error("usage: node check.mjs <localhost url|file.html> [--out dir] [--widths 390,768,1440]");
  process.exit(2);
} else {
  const target = /^(https?|file):/.test(args[0]) ? args[0] : pathToFileURL(resolve(args[0])).href;
  if (!isLocal(target)) {
    console.error("check.mjs opens only local files and localhost. Run the project on this machine and give that address.");
    process.exit(2);
  }
  process.exitCode = report(await run(target, widths, outDir), outDir) ? 1 : 0;
}
