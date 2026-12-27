# Finish checks

Run all of them before saying the work is done.

## 1. Run it

Build the project and open the real thing. Fix console errors and build warnings you caused.

## 2. Screenshots and numbers

```sh
node <skill folder>/scripts/check.mjs http://localhost:3000 --out ui-check
node <skill folder>/scripts/check.mjs index.html --out ui-check
```

It saves `390.png`, `768.png` and `1440.png` and reports contrast, sideways scroll, web fonts that did not load, spacing off the 4px grid and small tap targets. It needs Node 22 or later and Chrome (`CHROME_PATH` if Chrome is somewhere unusual). Fix every `FIX` line. Fix each `look` line or say why it stays.

Pages behind a sign in: use your agent's browser tool and take the three widths by hand.

## 3. Look at the three screenshots

Open every one. The script cannot see these:

- Does the first screen say what this is, and show the main action?
- Anything overlapping, cut off, wrapped badly (one word alone on a line), or floating with no neighbour?
- At 390: is it a designed phone layout, or a squeezed desktop?
- Is there one clear first thing to look at?
- Would this screen make sense with another product's name on it? If yes, it is still generic: show the product's own data, objects and words.

## 4. Use it

- Tab through: every control reachable, focus ring visible (`:focus-visible`, 2px accent, 2px offset).
- Every control has hover, focus, active and disabled states. Every list has loading, empty and error states.
- Images have `alt`. Icon buttons have `aria-label`. Inputs have a visible label.
- Motion: 150 to 250ms, `transform` and `opacity` only, off under `prefers-reduced-motion`.
- If the page supports dark mode, repeat the screenshots in it.

## 5. Tells that must be gone

Purple to blue gradients, gradient text, glows, glass blur cards, emoji icons, "New" badges with sparkles, tracked caps labels, headline left with two buttons and a picture right when nobody chose it, three identical feature cards with icon squares, fake browser windows, fake stats, pulsing dots, everything centered.

## Native apps

Skip the script. Typecheck, then screenshot each changed screen on a simulator or phone: light, dark if the app has it, and the largest text size.

## Also

- Say what you removed (buttons, claims, numbers) and ask for the real ones.
- A page with no way to act (call, book, buy, sign up) is not finished: ask for the link or number.
