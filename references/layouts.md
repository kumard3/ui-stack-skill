# Layouts

Ask a model for a landing page and it tends to draw the same one (14 of 14 pages in a test with three models, December 2026, started like this): logo top left, links top right, big headline on the left, one line of text, a button or two, usually a picture on the right. Changing the font and the colour does not hide that. Choose the shape of the first screen on purpose.

## How to choose

1. Ask what the visitor came to do or see: use something, compare, trust someone, look at a thing, find a time or a place.
2. Take the layout whose "fits" matches. Two fit? Take the one that shows the product sooner.
3. Say its name in the report. If you still end on "Split", write why the others were worse.
4. Change the shape of the next sections too. Do not follow a new first screen with three equal cards.

| Layout | Fits | First thing on the screen |
|---|---|---|
| Working tool | calculators, search, booking, converters | the real input, ready to type in |
| Counter | shops, bakeries, takeaway, tickets | the things for sale with prices |
| Timetable | gyms, classes, clinics, events, travel | today's real times |
| Poster | launches, festivals, bold brands | one sentence as wide as the page |
| Full photo | food, places, craft, sport | one photo edge to edge |
| Front page | news, blogs, communities, docs | the newest items, one large and the rest small |
| Letter | lawyers, therapists, founders, charities | a short signed text, one column |
| Document | legal, tax, insurance, audits | the paper itself, with notes in the margin |
| Index | portfolios, archives, agencies, tools with many parts | a long list, details appear beside the row |
| Map | local shops, property, delivery, travel | where it is or where it goes |
| Demo reel | video, music, games, animation | the thing playing |
| Side by side | repair, cleaning, design, migrations | before and after, same size |
| Steps | anything with a wait or a process | step one, already started |
| Console | developer tools, APIs, data | the command and its real output |
| Split | when nothing above fits | headline and picture next to each other |

## How to build them

**Working tool.** The input is the hero, 560 to 720 wide, with a sensible value already in it and the result updating next to it. Headline is small and sits above as a label. No second button: the tool is the button. Phone: input first, result under it, sticky.

**Counter.** A grid with unequal tiles: one large best seller, five or six small ones. Name, price and an add button on each tile. Headline is one line above the grid. Phone: two columns, large tile full width.

**Timetable.** Rows of time, name, person, places left, and a book button per row. Tabs for days. Past times fade. Headline is the day ("Today, Tuesday"). Phone: the same rows, two lines each.

**Poster.** One sentence set with `font-size: clamp(3.5rem, 13vw, 14rem)`, line height near 0.9, running edge to edge and breaking where you choose. Everything else is small and sits in the corners. Phone: same sentence, more lines, corners stack at the bottom.

**Full photo.** `min-height: 88svh`, the photo covers all of it, text sits where the photo is calm. Pick the crop for wide and for phone separately (`<picture>`). No dark layer over the whole photo: darken only behind the words. No photo from the owner? Do not use this layout.

**Front page.** A grid of 12 columns: the lead story takes 7, a second takes 5, a row of four small ones follows. Lines between items, no boxes. Dates are real. Phone: one column, the lead keeps its picture, the rest are headlines.

**Letter.** One column, 60 to 66 characters wide, starts with a greeting or with the problem, ends with a name, a photo and a phone number. Buttons are links in the text plus one at the end. Phone: the same.

**Document.** The contract, bill or report takes two thirds, tilted by nothing, at a readable size. Notes sit in the margin with a thin line to the clause they explain. The notes are the sales text. Phone: a note opens under its clause.

**Index.** Full width rows with a hairline between them: number, name, kind, year. Hover or focus shows the picture beside the list. The list is the whole page. Phone: the picture opens under the row on tap.

**Map.** A drawn or real map fills the screen with one marked place or route. A narrow panel on one side holds opening hours, address and the action. Phone: map on top at 45svh, panel under it.

**Demo reel.** The clip plays muted, large, with controls, and starts on its strongest second. The headline is a caption under it. `prefers-reduced-motion`: show a still with a play button. Phone: clip first, full width.

**Side by side.** Two frames of equal size with one line of text under each. A slider only if the two pictures match exactly. The headline names the difference with a number. Phone: stacked, after first.

**Steps.** Step one is open and can be filled in now, two and three are visible but closed, each with how long it takes. Phone: same, one under the other.

**Console.** A block with a real command and its real output, copy button on the command. Type is mono only inside the block. The headline says what the command gives you. Phone: the block scrolls sideways, the page does not.

**Split.** Give one side at least 60 percent. Put the product itself on the large side, never an illustration of it. One button, and the second action as a text link.

## Below the first screen

- Use at least three different section shapes on a page: a table, a long quote, a row of photos, a list with prices, a full width number, a form.
- A section needs a reason to exist: a question the visitor has. Write the question down, then answer it. No question, no section.
- Vary the width: some sections narrow, one that touches both edges.
- Three equal cards in a row means the content is a list. Set it as a list.
