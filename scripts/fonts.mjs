#!/usr/bin/env node
// Source of truth for the font styles. `node scripts/fonts.mjs` rebuilds references/fonts.md
// and preview/fonts.html; `node scripts/fonts.mjs --check` verifies every font and colour live.
import { writeFileSync } from "node:fs";

export const PALETTES = {
  paper:    { bg: "#FAF7F0", surface: "#FFFFFF", ink: "#1C1A17", muted: "#625C52", line: "#E5DFD2", accent: "#A33B20", on: "#FFFFFF", use: "editorial, writing, books" },
  graphite: { bg: "#FAFAFA", surface: "#FFFFFF", ink: "#171717", muted: "#5C5C5C", line: "#E4E4E4", accent: "#1F4FD8", on: "#FFFFFF", use: "work tools, dashboards" },
  night:    { bg: "#111315", surface: "#1A1D21", ink: "#ECEDEE", muted: "#A0A6AD", line: "#2C3137", accent: "#7FD1B9", on: "#0B1F19", use: "developer tools, monitoring" },
  sage:     { bg: "#F2F5EF", surface: "#FFFFFF", ink: "#1D2A21", muted: "#54634F", line: "#D8E0D1", accent: "#2F6B45", on: "#FFFFFF", use: "health, care, food growing" },
  clay:     { bg: "#FBF1EA", surface: "#FFFBF8", ink: "#33201A", muted: "#75574C", line: "#EFD9CC", accent: "#B4451F", on: "#FFFFFF", use: "food, community, home" },
  sun:      { bg: "#FFF6D8", surface: "#FFFDF4", ink: "#221C0A", muted: "#665A31", line: "#EEDF9F", accent: "#5B2BD9", on: "#FFFFFF", use: "kids, learning, games" },
  plum:     { bg: "#1D1420", surface: "#291D2D", ink: "#F4ECF3", muted: "#BBA9BA", line: "#43324A", accent: "#F0A868", on: "#2A1505", use: "nightlife, music, events" },
  ivory:    { bg: "#F6F2EA", surface: "#FCFAF5", ink: "#1E1B16", muted: "#655E50", line: "#DDD5C4", accent: "#6E5423", on: "#FFFFFF", use: "luxury, hotels, jewellery" },
  signal:   { bg: "#FFFFFF", surface: "#F4F4F2", ink: "#0A0A0A", muted: "#4D4D4D", line: "#0A0A0A", accent: "#C62800", on: "#FFFFFF", use: "brutalist, posters, launches" },
  marine:   { bg: "#EEF4F7", surface: "#FFFFFF", ink: "#0E2430", muted: "#4A626F", line: "#CFDEE6", accent: "#0B6478", on: "#FFFFFF", use: "travel, logistics, civic" },
  tape:     { bg: "#F1E4C9", surface: "#F8EFDB", ink: "#2B1D10", muted: "#66523A", line: "#D8C39A", accent: "#9C2F14", on: "#FFF5E4", use: "retro, vintage, records" },
  lime:     { bg: "#10120B", surface: "#1A1D12", ink: "#F3F6E8", muted: "#A9B093", line: "#32371F", accent: "#C6F24E", on: "#14180A", use: "sport, fitness, energy" },
};

// g = Google Fonts (and Fontsource), s = Fontshare. "Family|weights"
const S = (group, name, display, text, mono, track, lead, textLead, fits, not, pal, head, sub) =>
  ({ group, name, display, text, mono, track, lead, textLead, fits, not, pal, head, sub });

export const STYLES = [
  S("Editorial", "Broadsheet", "g:Newsreader|500;700", "g:Libre Franklin|400;600", "", "-0.01em", 1.08, 1.55, "news, newsletters, research notes", "dashboards, games", "paper", "What changed in your city this week", "Five stories, read and checked. Out every Friday."),
  S("Editorial", "Long Read", "g:Literata|600", "g:Figtree|400;600", "", "-0.01em", 1.12, 1.65, "blogs, courses, documentation with prose", "trading or ops screens", "paper", "Learn to cook one region at a time", "Short chapters you can finish on the train."),
  S("Editorial", "Journal", "g:Source Serif 4|600", "g:Source Sans 3|400;600", "g:Source Code Pro|500", "-0.005em", 1.15, 1.6, "academic tools, knowledge bases, publishing", "consumer apps that need energy", "marine", "Every citation, traced to its page", "Upload a draft and see which claims have a source."),
  S("Editorial", "Cover Story", "g:Bodoni Moda|700", "g:Hanken Grotesk|400;600", "", "-0.015em", 1.04, 1.5, "fashion media, culture sites, portfolios", "small dense UI (hairlines vanish under 24px)", "signal", "The people who dress the city", "Twelve tailors, one long weekend."),
  S("Editorial", "Small Press", "g:Young Serif|400", "g:Karla|400;700", "", "-0.01em", 1.12, 1.55, "independent bookshops, zines, author sites", "enterprise software", "clay", "Books we would lend a friend", "A new shelf on the first of the month."),
  S("Editorial", "Quiet Column", "g:Instrument Serif|400", "g:Instrument Sans|400;600", "", "-0.01em", 1.04, 1.55, "personal sites, studios, essays", "anything needing bold headlines", "ivory", "Notes from a studio of two", "We design one thing at a time and write down why."),

  S("Technical", "Datasheet", "g:IBM Plex Sans Condensed|600", "g:IBM Plex Sans|400;500", "g:IBM Plex Mono|500", "-0.005em", 1.15, 1.5, "hardware, industrial, data tables", "lifestyle brands", "graphite", "Sensor fleet, last 24 hours", "312 reporting, 4 quiet for more than an hour."),
  S("Technical", "Console", "g:Red Hat Display|700", "g:Red Hat Text|400;500", "g:Red Hat Mono|500", "-0.015em", 1.12, 1.55, "developer tools, APIs, infra", "wedding or food sites", "night", "Deploys that explain themselves", "Each release shows what changed and what it broke."),
  S("Technical", "Drafting Table", "g:Overpass|700", "g:Overpass|400;600", "g:Overpass Mono|500", "-0.01em", 1.15, 1.55, "maps, architecture, field work", "luxury goods", "marine", "Survey points, synced from the site", "Works offline and uploads when you are back."),
  S("Technical", "Research Desk", "g:STIX Two Text|600", "g:Public Sans|400;600", "g:Fira Code|500", "0em", 1.18, 1.6, "science apps, maths, lab notebooks", "playful consumer apps", "paper", "Run 48 is within tolerance", "Compare it with run 41 or export the raw values."),
  S("Technical", "Ops Board", "g:Archivo|600;800", "g:Archivo|400;500", "g:Martian Mono|400", "-0.015em", 1.1, 1.45, "monitoring, logistics, live boards", "long reading", "night", "Three routes are running late", "Dispatch has been told. Next update in 6 minutes."),
  S("Technical", "Civic", "g:Public Sans|700", "g:Public Sans|400;600", "", "-0.01em", 1.2, 1.6, "government, forms, public services", "brands that need to stand out", "marine", "Renew your parking permit", "Takes about four minutes. Have your plate number ready."),
  S("Technical", "Legible First", "g:Atkinson Hyperlegible Next|700", "g:Atkinson Hyperlegible Next|400;600", "g:Atkinson Hyperlegible Mono|500", "0em", 1.2, 1.6, "accessibility led products, health records, seniors", "fashion", "graphite", "Your next dose is at 8 pm", "Two tablets after food. Tap when taken."),

  S("Warm", "Neighbourhood", "g:Fraunces|600", "g:Nunito Sans|400;700", "", "-0.01em", 1.1, 1.55, "local business, cafes, markets", "security products", "clay", "Bread is out at seven", "Order tonight, pick it up warm tomorrow."),
  S("Warm", "Kitchen Table", "g:Gloock|400", "g:Mulish|400;700", "", "-0.01em", 1.12, 1.55, "recipes, family apps, home services", "developer tools", "clay", "Dinner for four, sorted", "Pick three meals and we write the shopping list."),
  S("Warm", "Open Door", "g:Bricolage Grotesque|700", "g:Onest|400;500", "", "-0.025em", 1.05, 1.5, "communities, events, non profits", "finance back office", "sun", "Come build the garden with us", "Saturday, 9 am. Tools and tea provided."),
  S("Warm", "Paperback", "g:Petrona|700", "g:Alegreya Sans|400;700", "", "-0.01em", 1.12, 1.55, "reading clubs, journaling, therapy", "speed focused tools", "sage", "Write three lines before bed", "Private by default. Nobody reads it but you."),
  S("Warm", "Good Care", "g:Lora|600", "g:Figtree|400;600", "", "-0.01em", 1.18, 1.6, "clinics, wellness, coaching", "gaming", "sage", "Physio visits without the waiting room", "Book a slot and get your plan the same day."),

  S("Playful", "Toybox", "g:Baloo 2|700;800", "g:Nunito|400;700", "", "0em", 1.08, 1.55, "children's apps, pet care", "law, banking", "sun", "Feed Biscuit before he notices", "A tiny reminder for every pet in the house."),
  S("Playful", "Sticker Sheet", "g:Lilita One|400", "g:Quicksand|500;700", "", "0em", 1.08, 1.5, "snack brands, creator merch, party apps", "serious data", "plum", "Make your friends jealous", "Die cut stickers from any photo, shipped in a week."),
  S("Playful", "Game Night", "g:Unbounded|700", "g:Onest|400;500", "", "-0.02em", 1.15, 1.5, "games, quizzes, social apps", "long forms", "plum", "Trivia, loud and live", "Join with a code. No account needed."),
  S("Playful", "Classroom", "g:Fredoka|600", "g:Lexend|400;500", "", "0em", 1.15, 1.6, "education, habit trackers, early readers", "premium goods", "sun", "Ten words today", "Spell them, say them, keep your streak."),
  S("Playful", "Doodle Pad", "g:Shantell Sans|700", "g:Shantell Sans|400", "", "0em", 1.15, 1.55, "whiteboards, idea tools, hobby apps", "anything a customer pays invoices in", "paper", "Scribble now, tidy later", "A board that keeps your messy first draft."),

  S("Luxury", "Maison", "g:Cormorant Garamond|500;600", "g:Jost|300;400", "", "0em", 1.05, 1.6, "fashion, fragrance, fine dining", "utility apps, small text", "ivory", "A scent made for late evenings", "Blended in small batches. Sent in linen."),
  S("Luxury", "Atelier", "g:Italiana|400", "g:Tenor Sans|400", "", "0.01em", 1.1, 1.65, "interiors, bridal, beauty studios", "anything under 20px in the display face", "ivory", "Rooms that stay calm", "Full home design, two projects a season."),
  S("Luxury", "Grand Hotel", "g:Marcellus|400", "g:Karla|400;700", "", "0.01em", 1.14, 1.6, "hotels, travel, real estate", "startups that want to feel fast", "marine", "Eight rooms above the lake", "Breakfast on the terrace from April."),
  S("Luxury", "Engraved", "g:Cinzel|600", "g:Raleway|400;600", "", "0.03em", 1.15, 1.6, "jewellery, awards, heritage brands", "body copy, chat, dashboards", "ivory", "Hallmarked by hand", "Each ring carries its maker and its year."),
  S("Luxury", "Modern Salon", "s:zodiak|400;700", "s:general-sans|400;500", "", "-0.015em", 1.08, 1.55, "galleries, premium services, architecture", "open source projects that ship font files", "ivory", "Buildings worth a second look", "A private tour of homes built before 1970."),

  S("Brutalist", "Raw Block", "g:Archivo Black|400", "g:Archivo|400;600", "g:Space Mono|400", "-0.02em", 1.0, 1.45, "design studios, launch pages, merch", "health, finance", "signal", "No templates. No fluff.", "We ship one site a month. Yours could be next."),
  S("Brutalist", "Concrete", "g:Syne|800", "g:Manrope|400;600", "", "-0.02em", 1.05, 1.5, "art events, agencies, music", "data heavy tools", "signal", "Sound in a car park", "Level 4. Bring ears."),
  S("Brutalist", "Wire Room", "g:Major Mono Display|400", "g:Courier Prime|400;700", "", "-0.03em", 1.2, 1.55, "net art, crypto culture, experimental sites", "anything that must be read quickly", "night", "signal lost", "Leave your address and we will find you."),
  S("Brutalist", "Loud Grotesk", "s:clash-display|600;700", "s:satoshi|400;500", "", "-0.02em", 1.02, 1.5, "launches, creator tools, streetwear", "quiet or clinical products", "lime", "Drop 09 is live", "Sixty pieces. No restock."),
  S("Brutalist", "Stencil Yard", "g:Big Shoulders Stencil|800", "g:Barlow|400;600", "", "0.01em", 1.0, 1.45, "workshops, gyms, construction, gear", "soft lifestyle brands", "signal", "Rent the whole workshop", "Saws, lathes and a bench, by the hour."),

  S("Retro", "Seventies", "g:Shrikhand|400", "g:Cabin|400;600", "", "0em", 1.1, 1.55, "record shops, food trucks, festivals", "enterprise", "tape", "Good grooves, fair prices", "Used vinyl, cleaned and graded."),
  S("Retro", "Marquee", "g:Limelight|400", "g:Josefin Sans|400;600", "", "0.01em", 1.12, 1.55, "cinemas, theatres, cocktail bars", "mobile UI with small headings", "plum", "Late show tonight", "Doors at nine. Twenty seats."),
  S("Retro", "Pixel Cart", "g:Pixelify Sans|600", "g:Space Mono|400;700", "", "0em", 1.1, 1.55, "indie games, retro tools, hack nights", "accessibility led products", "night", "Press start to deploy", "A tiny CI game for bored teams."),
  S("Retro", "Typed Memo", "g:Special Elite|400", "g:Courier Prime|400;700", "", "0em", 1.2, 1.6, "detective games, archives, letters", "forms people fill in daily", "tape", "Case file 17 is open", "Three witnesses. One of them is lying."),
  S("Retro", "Corner Shop", "g:Yellowtail|400", "g:Libre Caslon Text|400;700", "", "0em", 1.15, 1.6, "barbers, bakeries, diners", "software", "tape", "Fresh since morning", "Cuts, shaves and a chat. Walk in."),

  S("Handwritten accents", "Margin Notes", "g:Caveat|700", "g:Source Sans 3|400;600", "", "0em", 1.0, 1.6, "one annotation on top of a sober layout: courses, portfolios", "headlines on every section, buttons, tables", "paper", "this part matters", "Use the hand face for one note. Everything else stays plain."),
  S("Handwritten accents", "Marker Pen", "g:Permanent Marker|400", "g:Rubik|400;500", "", "0em", 1.2, 1.5, "fitness challenges, stickers, student apps", "body text of any length", "lime", "Day 14. Still going.", "Your group has not missed a morning yet."),
  S("Handwritten accents", "Site Sketch", "g:Architects Daughter|400", "g:Karla|400;700", "", "0em", 1.2, 1.55, "planning tools, early wireframes, craft kits", "trust heavy products", "marine", "Plan the shed first", "Drag the walls, get the cut list."),
  S("Handwritten accents", "Love Letter", "g:Sacramento|400", "g:Crimson Pro|400;600", "", "0em", 1.0, 1.55, "weddings, gifts, florists", "navigation, labels, anything under 32px", "clay", "with all my heart", "Send flowers with a note that sounds like you."),

  S("Condensed poster", "Gig Poster", "g:Bebas Neue|400", "g:DM Sans|400;500", "", "0.01em", 0.95, 1.5, "events, trailers, merch", "sentence case headlines (it is caps only)", "plum", "Friday night, rooftop", "Four bands, one ticket."),
  S("Condensed poster", "Scoreboard", "g:Barlow Condensed|700", "g:Barlow|400;500", "", "0em", 1.0, 1.5, "sport, fitness, live stats", "luxury, therapy", "lime", "Personal best by 12 seconds", "Splits for every kilometre below."),
  S("Condensed poster", "Tall Headline", "g:Anton|400", "g:Epilogue|400;600", "", "0.005em", 1.02, 1.5, "video creators, news promos, campaigns", "calm products", "signal", "Stop guessing your prices", "A calculator built from real invoices."),
  S("Condensed poster", "Rail Timetable", "g:League Gothic|400", "g:Libre Caslon Text|400;700", "", "0.005em", 0.98, 1.6, "museums, city guides, long features", "compact dashboards", "tape", "The night train returns", "Sleeper berths on sale from Monday."),

  S("Indian scripts", "Devanagari Poster", "g:Rozha One|400", "g:Mukta|400;600", "", "0", 1.3, 1.6, "Hindi or Marathi campaigns, festivals, food", "dense UI in the display face", "clay", "आज का काम, आज ही", "अपनी दुकान का हिसाब एक जगह रखें।"),
  S("Indian scripts", "Devanagari Product", "g:Anek Devanagari|700", "g:Hind|400;600", "", "0", 1.35, 1.6, "Hindi or Marathi apps, billing, delivery", "luxury", "graphite", "आज का काम, आज ही", "अपनी दुकान का हिसाब एक जगह रखें।"),
  S("Indian scripts", "Devanagari Book", "g:Tiro Devanagari Hindi|400", "g:Noto Sans Devanagari|400;600", "", "0", 1.4, 1.7, "literature, education, heritage", "bold marketing", "paper", "आज का काम, आज ही", "अपनी दुकान का हिसाब एक जगह रखें।"),
  S("Indian scripts", "Bengali", "g:Galada|400", "g:Hind Siliguri|400;600", "", "0", 1.4, 1.65, "Bengali food, culture, local shops", "UI labels in the display face", "clay", "আজকের কাজ আজই", "আপনার দোকানের হিসাব এক জায়গায় রাখুন।"),
  S("Indian scripts", "Tamil", "g:Anek Tamil|700", "g:Mukta Malar|400;600", "", "0", 1.4, 1.7, "Tamil apps, learning, commerce", "tight line heights", "sage", "இன்றைய வேலை இன்றே", "உங்கள் கடைக் கணக்கை ஒரே இடத்தில் வையுங்கள்."),
  S("Indian scripts", "Telugu", "g:Ramabhadra|400", "g:Mandali|400", "", "0", 1.45, 1.7, "Telugu campaigns, local services", "weight based hierarchy (one weight only)", "marine", "నేటి పని నేడే", "మీ దుకాణం లెక్కలు ఒకే చోట ఉంచండి."),
  S("Indian scripts", "Gujarati", "g:Rasa|700", "g:Hind Vadodara|400;600", "", "0", 1.35, 1.65, "Gujarati business, ledgers, news", "playful games", "ivory", "આજનું કામ આજે જ", "તમારી દુકાનનો હિસાબ એક જગ્યાએ રાખો."),
  S("Indian scripts", "Gurmukhi", "g:Anek Gurmukhi|700", "g:Mukta Mahee|400;600", "", "0", 1.4, 1.65, "Punjabi apps, community, farming", "tight line heights", "sun", "ਅੱਜ ਦਾ ਕੰਮ ਅੱਜ ਹੀ", "ਆਪਣੀ ਦੁਕਾਨ ਦਾ ਹਿਸਾਬ ਇੱਕ ਥਾਂ ਰੱਖੋ।"),
  S("Indian scripts", "Kannada", "g:Anek Kannada|700", "g:Noto Sans Kannada|400;600", "", "0", 1.4, 1.7, "Kannada apps, civic, transport", "tight line heights", "marine", "ಇಂದಿನ ಕೆಲಸ ಇಂದೇ", "ನಿಮ್ಮ ಅಂಗಡಿಯ ಲೆಕ್ಕವನ್ನು ಒಂದೇ ಕಡೆ ಇಡಿ."),
  S("Indian scripts", "Malayalam", "g:Anek Malayalam|700", "g:Manjari|400;700", "", "0", 1.45, 1.7, "Malayalam apps, news, services", "narrow columns (long words)", "sage", "ഇന്നത്തെ പണി ഇന്നുതന്നെ", "നിങ്ങളുടെ കടയിലെ കണക്ക് ഒരിടത്ത് സൂക്ഷിക്കൂ."),
  S("Indian scripts", "Odia", "g:Anek Odia|700", "g:Noto Sans Oriya|400;600", "", "0", 1.45, 1.7, "Odia apps, public information", "tight line heights", "graphite", "ଆଜିର କାମ ଆଜି", "ଆପଣଙ୍କ ଦୋକାନର ହିସାବ ଗୋଟିଏ ସ୍ଥାନରେ ରଖନ୍ତୁ।"),
];

const parse = (spec) => {
  if (!spec) return null;
  const [src, rest] = [spec[0], spec.slice(2)];
  const [id, w] = rest.split("|");
  const family = src === "s" ? id.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join(" ") : id;
  return { src, id, family, weights: w.split(";").map(Number) };
};
const slug = (family) => family.toLowerCase().replaceAll(" ", "-");

function families(style) {
  const all = new Map();
  for (const f of [style.display, style.text, style.mono].map(parse).filter(Boolean)) {
    const seen = all.get(f.family);
    if (seen) seen.weights = [...new Set([...seen.weights, ...f.weights])].sort((a, b) => a - b);
    else all.set(f.family, { ...f, weights: [...f.weights] });
  }
  return [...all.values()];
}

const gParam = (f) => `family=${f.family.replaceAll(" ", "+")}${f.weights.join() === "400" ? "" : `:wght@${f.weights.join(";")}`}`;
function cssUrls(list) {
  const g = list.filter((f) => f.src === "g");
  const s = list.filter((f) => f.src === "s");
  return [
    g.length && `https://fonts.googleapis.com/css2?${g.map(gParam).join("&")}&display=swap`,
    ...s.map((f) => `https://api.fontshare.com/v2/css?f[]=${f.id}@${f.weights.join()}&display=swap`),
  ].filter(Boolean);
}

const role = (f) => (f ? `${f.family} ${f.weights.join(", ")}` : "none");

function markdown() {
  let out = `# Font styles

${STYLES.length} styles. A style is a pairing plus the settings that make it work. Pick one per product and keep it.
Browse them by eye in [../preview/fonts.html](../preview/fonts.html) or [../preview/fonts.png](../preview/fonts.png).

This file is generated by \`scripts/fonts.mjs\`. Edit that, not this.

## How to choose

1. Write the product's character in two or three words (see SKILL.md).
2. Open the matching group below. Take the style whose "fits" line names your kind of product.
3. Skip any style whose "avoid" line names it.
4. A real brand font the product already has beats every style here.

Check that the currency signs and accented letters your product needs exist in the face you pick (some mono and display faces lack ₹).

Rules for every style: body text 16px or more on the web, at most two weights of the text face in UI, the display face only at 24px and up. Letter spacing in the table is for the display face; text face stays at 0.

Indian scripts: keep letter spacing at 0 (tracking breaks joined letters and vowel signs), keep the line heights given, set \`lang\` on the page, and have a native reader check the copy.

## Licences

- Fonts marked **Google Fonts** are open licensed (nearly all SIL OFL 1.1; the licence of each is listed). You can self host them from the npm packages shown.
- Fonts marked **Fontshare** are free for commercial use under the [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl). That is not an open source licence: do not commit the font files to a public repository, ship them in a template others reuse, or offer them as a choice inside a design tool. Load them with the CSS line.
`;
  out += `
## Index

Read this table, choose, then read only that style's section (search for \`### Name\`).

| Style | Group | Faces | Fits |
|---|---|---|---|
${STYLES.map((s) => `| ${s.name} | ${s.group} | ${families(s).map((f) => f.family).join(", ")} | ${s.fits} |`).join("\n")}
`;
  let group = "";
  for (const s of STYLES) {
    if (s.group !== group) out += `\n## ${(group = s.group)}\n`;
    const [d, t, m] = [s.display, s.text, s.mono].map(parse);
    const list = families(s);
    const source = list.map((f) => {
      const where = f.src === "g" ? `Google Fonts, ${LICENCE[f.family] ?? "OFL-1.1"}` : "Fontshare, ITF FFL";
      const url = f.src === "g" ? `https://fonts.google.com/specimen/${f.family.replaceAll(" ", "+")}` : `https://www.fontshare.com/fonts/${f.id}`;
      return `[${f.family}](${url}) (${where})`;
    });
    const imports = cssUrls(list).map((u) => `@import url("${u}");`);
    const npm = list.filter((f) => f.src === "g");
    out += `
### ${s.name}

- Display: ${role(d)}. Text: ${role(t)}.${m ? ` Mono: ${role(m)}.` : ""}
- Display letter spacing ${s.track}, line height ${s.lead}. Text line height ${s.textLead}.
- Fits: ${s.fits}. Avoid for: ${s.not}. Colour: \`${s.pal}\`.
- Source: ${source.join(", ")}.

\`\`\`css
${imports.join("\n")}
\`\`\`
`;
    if (npm.length) {
      out += `
\`\`\`sh
npm i ${npm.map((f) => `@fontsource/${slug(f.family)}`).join(" ")}
\`\`\`
\`\`\`js
${npm.flatMap((f) => f.weights.map((w) => `import "@fontsource/${slug(f.family)}/${w}.css";`)).join("\n")}
\`\`\`
`;
    }
  }
  return out;
}

const PALETTE_DOC = () => Object.entries(PALETTES).map(([n, p]) => `| \`${n}\` | ${p.bg} | ${p.surface} | ${p.ink} | ${p.muted} | ${p.line} | ${p.accent} | ${p.on} | ${p.use} |`).join("\n");

const colorDoc = () => `# Colour

Twelve palettes, each checked for 4.5 to 1 contrast on ink, muted text, accent and button text. Generated by \`scripts/fonts.mjs\`.

| name | bg | surface | ink | muted | line | accent | on accent | for |
|---|---|---|---|---|---|---|---|---|
${PALETTE_DOC()}

\`\`\`css
:root { --bg: ; --surface: ; --ink: ; --muted: ; --line: ; --accent: ; --on-accent: ; }
\`\`\`

## Rules

- A product's own brand colour wins. Put it in \`--accent\`, keep the neutrals, and check contrast.
- Roughly 90% neutrals, 10% accent. The accent marks the main action, the current selection and links. Nothing else.
- One accent. Success, warning and error colours appear only when something has that state.
- Text is \`ink\` or \`muted\`. Do not invent a third grey, and do not fade text with opacity.
- \`line\` is for dividers. An input or control border needs 3 to 1 against its background: use \`muted\`.
- No gradient on text or backgrounds, no coloured glow, no tinted shadow. Shadow, if any: \`0 1px 2px rgb(0 0 0 / .08)\`.
- Dark theme: take a dark palette (\`night\`, \`plum\`, \`lime\`), do not invert a light one. Raise surfaces by getting lighter, not by adding shadow.
- Never say something with colour alone. Add a word or an icon.
`;

const LANG = { "Devanagari Poster": "hi", "Devanagari Product": "hi", "Devanagari Book": "hi", Bengali: "bn", Tamil: "ta", Telugu: "te", Gujarati: "gu", Gurmukhi: "pa", Kannada: "kn", Malayalam: "ml", Odia: "or" };

function html() {
  const esc = (x) => x.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
  const unique = new Map();
  for (const s of STYLES) for (const f of families(s)) {
    const seen = unique.get(f.family);
    unique.set(f.family, seen ? { ...seen, weights: [...new Set([...seen.weights, ...f.weights])].sort((a, b) => a - b) } : f);
  }
  const all = [...unique.values()];
  const g = all.filter((f) => f.src === "g");
  const urls = [];
  for (let i = 0; i < g.length; i += 20) urls.push(...cssUrls(g.slice(i, i + 20)));
  urls.push(...cssUrls(all.filter((f) => f.src === "s")));
  const stack = (f) => `'${f.family}'`;
  const groups = [...new Set(STYLES.map((s) => s.group))];
  const card = (s) => {
    const [d, t, m] = [s.display, s.text, s.mono].map(parse);
    const p = PALETTES[s.pal];
    const vars = `--bg:${p.bg};--surface:${p.surface};--ink:${p.ink};--muted:${p.muted};--line:${p.line};--accent:${p.accent};--on:${p.on};--d:${stack(d)};--t:${stack(t)};--m:${stack(m ?? t)}`;
    const lang = LANG[s.name];
    return `<figure>
<div class="screen" style="${esc(vars)}"${lang ? ` lang="${lang}"` : ""}>
<p class="head" style="font-weight:${d.weights.at(-1)};letter-spacing:${s.track};line-height:${s.lead}">${esc(s.head)}</p>
<p class="sub" style="line-height:${s.textLead}">${esc(s.sub)}</p>
<div class="row"><span class="btn" style="font-weight:${t.weights.at(-1)}">${lang ? esc(s.head.split(/[ ,]/)[0]) : "Get started"}</span><span class="meta">1,248 · 12:45</span></div>
</div>
<figcaption><b>${esc(s.name)}</b><span>${esc([...new Set([d.family, t.family, m?.family].filter(Boolean))].join(" + "))}</span><span>${esc(s.fits)}</span></figcaption>
</figure>`;
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Font styles</title>
${urls.map((u) => `<link rel="stylesheet" href="${esc(u)}">`).join("\n")}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font:14px/1.45 system-ui,sans-serif;background:#e9e9e7;color:#171717;padding:32px 24px}
header,section{max-width:1560px;margin:0 auto}
h1{font-size:24px}
h2{font-size:18px;margin:32px 0 12px}
.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(264px,100%),1fr))}
figure{display:flex;flex-direction:column;background:#fff;border-radius:8px;overflow:hidden;min-width:0}
.screen{flex:1;background:var(--bg);color:var(--ink);padding:24px;min-height:232px;display:flex;flex-direction:column;gap:12px;font-family:var(--t),sans-serif}
.head{font-family:var(--d),serif;font-size:32px;overflow-wrap:break-word;font-synthesis:none}
.sub{font-size:16px;color:var(--muted)}
.row{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--line)}
.btn{background:var(--accent);color:var(--on);padding:8px 16px;border-radius:6px;font-size:14px}
.meta{font-family:var(--m),monospace;font-size:13px;color:var(--muted);white-space:nowrap}
figcaption{display:flex;flex-direction:column;gap:2px;padding:12px 16px 16px}
figcaption span{color:#5c5c5c;font-size:12px}
</style>
</head>
<body>
<header><h1>${STYLES.length} font styles</h1><p>Pick by eye, then tell your agent the name, for example "use the Neighbourhood style". Fonts load from Google Fonts and Fontshare, so this page needs internet.</p></header>
${groups.map((name) => `<section><h2>${name}</h2><div class="grid">\n${STYLES.filter((s) => s.group === name).map(card).join("\n")}\n</div></section>`).join("\n")}
</body>
</html>
`;
}

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

let LICENCE = {};
async function loadLicences(failures) {
  const done = new Map();
  for (const f of STYLES.flatMap(families)) {
    const key = `${f.src}:${f.family}`;
    done.set(key, { ...f, weights: [...new Set([...(done.get(key)?.weights ?? []), ...f.weights])] });
  }
  for (const f of done.values()) {
    if (f.src === "s") {
      const res = await fetch(cssUrls([f])[0]);
      const css = await res.text();
      for (const w of f.weights) if (!css.includes(`font-weight: ${w};`)) failures.push(`${f.family}: Fontshare has no weight ${w}`);
      continue;
    }
    const res = await fetch(`https://api.fontsource.org/v1/fonts/${slug(f.family)}`);
    if (!res.ok) { failures.push(`${f.family}: Fontsource ${res.status}`); continue; }
    const info = await res.json();
    LICENCE[f.family] = typeof info.license === "string" ? info.license : info.license?.type;
    if (info.family !== f.family) failures.push(`${f.family}: Fontsource calls it ${info.family}`);
    for (const w of f.weights) if (!info.weights.includes(w)) failures.push(`${f.family}: no weight ${w} (has ${info.weights})`);
    const google = await fetch(cssUrls([f])[0]);
    if (!google.ok) failures.push(`${f.family}: Google Fonts ${google.status}`);
    const npm = await fetch(`https://registry.npmjs.org/@fontsource/${slug(f.family)}/latest`);
    if (!npm.ok) failures.push(`${f.family}: npm ${npm.status}`);
  }
  return done.size;
}

const failures = [];
for (const [name, p] of Object.entries(PALETTES))
  for (const [a, b] of [["ink", "bg"], ["ink", "surface"], ["muted", "bg"], ["muted", "surface"], ["accent", "bg"], ["on", "accent"]])
    if (ratio(p[a], p[b]) < 4.5) failures.push(`${name}: ${a} on ${b} is ${ratio(p[a], p[b]).toFixed(2)}`);

const checked = await loadLicences(failures);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
if (process.argv.includes("--check")) {
  console.log(`ok: ${STYLES.length} styles, ${checked} families, ${Object.keys(PALETTES).length} palettes`);
  console.log(Object.entries(Object.groupBy(Object.entries(LICENCE), ([, l]) => l)).map(([l, v]) => `${l}: ${v.length}`).join(", "));
} else {
  writeFileSync(new URL("../references/fonts.md", import.meta.url), markdown());
  writeFileSync(new URL("../references/color.md", import.meta.url), colorDoc());
  writeFileSync(new URL("../preview/fonts.html", import.meta.url), html());
  console.log(`wrote ${STYLES.length} styles, ${checked} families`);
}
