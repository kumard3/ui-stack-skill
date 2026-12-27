# Type scale

Fonts come from [fonts.md](fonts.md). Sizes come from here.

## App screens (dense)

| Role | Size / line height | Weight |
|---|---|---|
| Page title | 24 / 32 | bold |
| Section title | 18 / 24 | bold |
| Body and controls | 16 / 24 | regular |
| Table rows, secondary | 14 / 20 | regular |
| Caption, helper | 13 / 16 | regular |

## Marketing pages

| Role | Size | Line height |
|---|---|---|
| Hero | `clamp(2.25rem, 5vw + 1rem, 4.5rem)` | 1.05 |
| Section | `clamp(1.75rem, 2vw + 1rem, 2.5rem)` | 1.15 |
| Sub heading | 1.25rem | 1.3 |
| Lead | 1.125rem to 1.25rem | 1.55 |
| Body | 1rem to 1.125rem | 1.6 |

## Rules

- Nothing under 12px. Inputs 16px or more on phones, so iOS does not zoom.
- Two weights per face. Size, weight and colour make hierarchy; adding a fourth size rarely does.
- Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`.
- Negative letter spacing only on large Latin headings. Never on body text, never on Indian or Arabic scripts.
- No tracked all caps labels above headings. Sentence case.
- Use `rem`, so the reader's font size setting works.
- Load only the weights you use, with `font-display: swap` and a fallback in the same category.
