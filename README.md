# ui-stack

An agent skill for when your app looks AI made. It looks at your product, picks a layout, one of 57 font styles and a colour palette, builds or cleans up the screens, and checks them at phone, tablet and desktop width.

![The same bicycle shop page before and after](assets/before-after.png)

A real run, not a mock up: [the plain demo page](assets/demo-before.html) was given to Claude Code (Sonnet) with this skill installed and the message "My page index.html looks AI-made. Fix it. I am not around to answer questions, so decide yourself." [This is what it wrote](assets/demo-after.html). It also removed claims that looked invented and asked for a phone number. Your results will differ from run to run.

## Why it picks a layout first

On 27 December 2026 I asked Claude, ChatGPT and Gemini for landing pages for the same five businesses: a bakery, a gym, a law office, an invoice app and a reading app for kids. 14 pages came back. All 14 had the big headline on the left with a button under it, and 13 had the picture or a card on the right.

![Five pages by Claude without the skill, and the same five requests with the skill](assets/layouts.jpg)

Top row: Claude Opus 5.6, one plain request each. Bottom row: the same model and the same requests with this skill, where it could also check its own screenshots. The gym opens with a timetable you can book from, the law office opens with a marked contract. One run each, so yours will look different.

[See all 57 font styles](preview/fonts.png), or open `preview/fonts.html` in a browser.

## Install

Pick your tool. Each line needs [Node.js](https://nodejs.org) and uses the [skills CLI](https://github.com/vercel-labs/skills). Drop `-g` to install into the current project only.

```sh
npx skills add kumard3/ui-stack-skill -g -a claude-code
npx skills add kumard3/ui-stack-skill -g -a codex
npx skills add kumard3/ui-stack-skill -g -a cursor
```

Without the CLI, clone it into the folder your tool reads ([Claude Code](https://code.claude.com/docs/en/skills), [Codex](https://developers.openai.com/codex/skills), [Cursor](https://cursor.com/docs/skills)):

```sh
git clone https://github.com/kumard3/ui-stack-skill ~/.claude/skills/ui-stack   # Claude Code
git clone https://github.com/kumard3/ui-stack-skill ~/.agents/skills/ui-stack   # Codex
git clone https://github.com/kumard3/ui-stack-skill ~/.cursor/skills/ui-stack   # Cursor
```

## Use

Open your project and say what is wrong:

> My app looks AI made. Make it look designed.

If the skill does not start by itself, call it by name: `/ui-stack` in Claude Code and Cursor, `$ui-stack` in Codex.

## What is inside

| File | What it holds |
|---|---|
| `SKILL.md` | the flow: look, name the product, pick a lane, pick a layout, type and colour, build, check |
| `references/layouts.md` | 15 first screen layouts, what each one fits, how to build it for desktop and phone |
| `references/fonts.md` | 57 font styles with weights, spacing, licence, CSS import and npm packages |
| `references/color.md` | 12 palettes, contrast checked |
| `references/spacing.md`, `type-scale.md`, `copy.md` | exact values and writing rules |
| `references/checks.md` | what must be true before the work is done |
| `references/helpers.md` | other people's tools that pair well with this |
| `scripts/check.mjs` | screenshots at 390, 768, 1440 and a short list of faults (Node 22+ and Chrome, no packages) |
| `scripts/fonts.mjs` | rebuilds the font files and verifies every font and palette (needs internet) |

## Licence

The text and code in this repository are [MIT](LICENSE).

The fonts are not part of this repository and keep their own licences. Most come from Google Fonts under the SIL Open Font License, a few under Apache 2.0. Two styles use [Fontshare](https://www.fontshare.com) fonts, which are free for commercial use under the [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl) but are not open source: do not put their files in a public repository.

## Credits

No text or code was copied from these projects. They shaped how I work, and each can be added on top (see [helpers](references/helpers.md)).

- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0
- [Hallmark](https://github.com/nutlope/hallmark) by Together AI, MIT
- [Astryx](https://github.com/facebook/astryx), MIT
- [21st](https://github.com/21st-dev/skill), Apache 2.0
- [Hairline](https://github.com/lucasmarkes/hairline) by Lucas Marques, MIT
- [apple-design](https://github.com/dickwu/apple-design-skill) by dickwu, MIT
- Fonts listed through [Google Fonts](https://fonts.google.com), [Fontsource](https://fontsource.org) and [Fontshare](https://www.fontshare.com)
