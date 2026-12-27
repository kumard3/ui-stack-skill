# Spacing and layout

Scale, in px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Nothing in between.

| Where | Value |
|---|---|
| Icon to its label | 8 |
| Label to its input | 8 |
| Between fields in a form | 16 |
| Inside a button | 12 vertical, 16 horizontal, 44 high on touch screens |
| Inside a card or panel | 16 on phones, 24 from 768 up |
| Between cards | 16 |
| Between sections, app screen | 32 |
| Between sections, marketing page | 64 on phones, 96 from 1024 up |
| Page side padding | 16 on phones, 24 at 768, 32 at 1440 |

- Related things sit closer than unrelated things. The gap under a heading is smaller than the gap above it.
- Use `gap` on a flex or grid parent. Avoid stacking margins on children.
- Text column: `max-width: 65ch`. Page: `max-width: 1120px` for marketing, fluid with a fixed sidebar (240px) for apps.
- Radius: pick one of 0, 4, 8 or 12 for controls and use one step larger for containers. Pill only for chips.
- A border or a background step separates things. Use one, not both plus a shadow.
- Not everything needs a card. Lists of like items are rows with dividers. Never a card inside a card.
- Align to a few edges. Left align text and forms. Center only a short hero or an empty state.
- Numbers in tables: right aligned, `font-variant-numeric: tabular-nums`.
- Phone first: one column, then add columns at 768 and 1024. No sideways scroll at 390 or at 320.
