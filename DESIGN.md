# Edge

Edge is the Groundshift design system. It is one brand in two modes:

- **Edge Mono** is for working: the app, dashboards, internal tools.
- **Edge Classic** is for persuading: decks, the website, social posts, events.

Exact values live in `tokens/edge.tokens.json`. If this file and the tokens disagree, the tokens win.

## Choose a mode

| You are making | Use |
| --- | --- |
| App screens, dashboards, forms, tables | Edge Mono |
| Internal tools and prototypes of the app | Edge Mono |
| Pitch decks and one-pagers | Edge Classic |
| Website, social posts, event material | Edge Classic |
| App sign-in, onboarding, empty states | Edge Mono, with one Classic moment |
| App screenshots inside a deck | Edge Classic page, Edge Mono screenshot |

A Classic moment is one gradient panel or one serif statement on an otherwise Mono screen. Tables, charts and forms never have one.

## Shared by both modes

- **Fonts:** Host Grotesk for headlines, Inter for reading text, IBM Plex Mono for data and small labels.
- **Greys:** warm stone. Never blue-grey.
- **Corners:** square, radius 0. No rounded rectangles or pills.
- **Lines:** 1px hairlines. Almost no shadow.
- **Icons:** real SVG icons. Never type an arrow character (such as `→` or `↑`) as an icon.
- **Writing:** short sentences in sentence case. One idea per block.

Load the fonts, or the browser silently falls back to its own:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans+Thai:wght@400;500;600&display=swap">
```

---

## Edge Mono

Quiet and dense, so the numbers stand out. Light by default, with a full dark theme.

### Colour

The palette is closed. If a colour is not listed here, do not use it.

- **Neutral** carries about 90% of every screen: white surfaces, `neutral-200` borders, `neutral-900` text, `neutral-500` secondary text.
- **Success, warning, error** mean status and nothing else. Pair a 50 fill, a 200 border and 700 text.
- **Danger** is the destructive button only.
- **Money** (terracotta) and **carbon** (stone) are for chart marks only. Rank 1 is the most important. Everything past the top ranks uses `viz-other`.
- There is no brand accent in the app. Ember, the brand orange, stays out, because terracotta already means money.

In dark, `white` becomes the dark surface and the neutral ramp flips, so the same names work in both themes.

### Type

| Role | Setting |
| --- | --- |
| Display | Host Grotesk 40, regular |
| H1 | Host Grotesk 30, regular |
| H2 | Host Grotesk 24, regular |
| H3 | Inter 18, semibold |
| Body | Inter 15 |
| Body small | Inter 14 |
| Caption | Inter 12, `neutral-500` |
| Micro | Inter 10, `neutral-500` |
| Numbers | IBM Plex Mono 13, tabular figures |

Thai uses IBM Plex Sans Thai for every role, and Chinese uses Noto Sans SC. Neither takes wide letter spacing.

### Components

| Component | Rule |
| --- | --- |
| Button | 28, 32 or 44px high. Primary is `neutral-900` with white text. One primary per view. |
| Badge | 24px high, 1px border, 12px medium text. Six variants: faded, default, strong, success, warning, error. |
| Chip | 28px high, with a 20px tinted icon square. |
| Card | 1px `neutral-200` border, white fill, 40px header with a small uppercase title, 16px padding. |
| Avatar | The one circle in the app. |
| Floating layers | The only place for the soft-lift shadow: `0 10px 20px -3px rgb(0 0 0 / 0.05)`. |

Hover and press take 150ms. Between two values use the `arrow-forward` icon, for a link that leaves the app use `arrow-outward`, and for a trend use `arrow-up`, turned over for down.

React source for every component is in `src/components`. The page at `/mono` shows each one in every variant.

---

## Edge Classic

Warmer and slower than Mono, with one idea at a time. Dark by default.

### Colour

- **Canvas** `#17100F` is the page. **Ink** `#FDFCFC` is main text, **ink-soft** is body text, **ink-quiet** is captions.
- **Ember** `#FC6A2C` is the Groundshift brand orange. It leads the gradients.
- Text on solid `ember-500` is canvas-dark. White on it has a contrast of only 2.9, which is too low to read.
- For orange on a light page use `ember-600`, which stays readable.

### Gradients

| Name | Use |
| --- | --- |
| `ember` | The signature. Covers, key claims, calls to action. |
| `dusk` | Focus on one item among several. |
| `aurora` | The one light gradient, for product visuals. |
| `tide` | Calm endings, trust and compliance. |
| `moss` | Partners, growth and carbon stories. |
| `headline` | Text fill for one name or number per page. |

- One gradient per slide or screen, and mostly ember.
- Keep the dark part behind the text. Let the colour sit in a corner or along an edge.
- Use the images, not a CSS or slide-tool gradient. A plain gradient looks flat beside them, because these change colour as they fade and have uneven light and film grain.
- You can crop, mirror or scale them, for example to move the glow away from the text. Do not recolour them, stretch them or blur the grain away.

| For | File |
| --- | --- |
| Slides, social and print | `public/gradients/<name>.jpg`, 2560 × 1440 |
| Web | `public/gradients/<name>.webp`, 1920 × 1080, or `var(--edge-gradient-<name>)` from `tokens/edge.css` |

The files are also at `https://groundshift.github.io/edge-design-system/gradients/<name>.webp` (or `.jpg`). If a page cannot load files from other sites, put the image inside it as a data URI. `headline` is the exception: it is a CSS gradient, for text.

### Make a new gradient

First crop, mirror or enlarge one of the five. If it still doesn't fit, try another seed. Write a new recipe only when no existing mood is right.

The generator is `scripts/gradients.py`, in the repo and in the Claude skill:

```bash
pip install numpy scipy pillow
python3 scripts/gradients.py ember --try     # nine seeds of ember on one sheet
python3 scripts/gradients.py ember --seed 4 --out my-gradients
```

To write a recipe, copy the closest one in `S` at the bottom of the script, give it a new name and change the points. Then run it with `--try`, look at the sheet, and choose a seed.

**What makes it look like Edge**

- **Start from the dark.** Give canvas `#17100F`, or a near-black of the same mood, the most weight. A third to a half of the picture stays nearly black, on the side where the text goes. Aurora is the one light exception.
- **Use five to seven points.** Two or three are dark, two or three are the colour, and one is a small highlight. Aurora needs more, because its bands repeat.
- **Change hue on the way to dark.** Orange goes through rust to plum or olive, never straight to black or grey. This is what makes it look like light.
- **Keep colours muted.** Use rust, clay and plum over large areas. Let pure ember `#FC6A2C` or a paler orange appear only as the small highlight.
- **Tie it to the brand.** Put a warm orange, rust or clay somewhere in it. Tide is the one that has none.
- **Push colour to the edge.** Put the brightest points at or just outside an edge or corner, never in the middle.
- **Leave the grain and warp as they are.** Most recipes use warp 0.16, and calmer ones 0.09.

**What to avoid**

- A shape you can name, such as a circle, a spotlight or an even stripe. If you see one, change the seed or the point sizes.
- Neon, rainbow, or purple to blue with nothing warm in it.
- Two bright areas that compete.
- Copying a stock image or another brand's gradient. Take the mood, and write your own points.

**Before you keep it**

- The script prints how much is nearly black and how much carries white text. Aim for at least 35% and 85%, except for a light one.
- Put a real headline on it, and look at it full size and as a thumbnail.
- Use it once, or add it to the set for everyone. To add it, commit the recipe and both images, then add the name to `tokens/edge.tokens.json`, the table above and the list in `src/pages/classic/index.tsx`.

### Type

| Role | Font | Slide | Web |
| --- | --- | --- | --- |
| Cover | Host Grotesk 700 | 58pt | 72px |
| Headline | Host Grotesk 400 | 20 to 28pt | 40px |
| Result (a measured number) | Host Grotesk 600 | 36pt or more | 64px |
| Statement or quote | Instrument Serif 400 | 36pt | 64px |
| Price | Instrument Serif 400 | 36pt | 64px |
| Item heading | Instrument Serif 400 | 24pt, or 18pt when tight | 32px |
| Body | Inter 400 | 9 to 10pt | 16px |
| Label | IBM Plex Mono 400 | 8pt | 12px |

Slide sizes are for a 10 × 5.625 inch page, the Google Slides default.

### Instrument Serif

It has three jobs:

1. **Item headings:** the short titles under a headline.
2. **Prices and offers:** what something costs, or what we call the offer.
3. **One statement or quote** that stands alone on a page.

Everything else is Host Grotesk or Inter. That includes the main headline, results we measured, buttons, menus, captions and body text.

How to set it:

- Slides use three sizes: 36, 24 and 18pt. Never go smaller.
- Make it at least twice the size of the text under it. At 18pt, keep that text to 9pt.
- Italicise one to three words that carry the point. A heading of one word stays upright.
- One weight, sentence case. Never bold, never all capitals.
- Set units and small print beside a price in Inter.

### Thai

- Instrument Serif has no Thai letters, so Thai is always **IBM Plex Sans Thai**, as in the app. Google Slides has it too.
- If a heading contains any Thai, set the whole line in IBM Plex Sans Thai, English words included. Instrument Serif beside Thai letters looks mismatched.
- Item headings and statements are weight 500. Main headlines and body text are 400.
- Instrument Serif stays for headings with no Thai, and for prices that stand alone.
- Give Thai headings a line height of 1.4, so vowels and tone marks never touch the line above.
- Never italicise a Thai heading. Let size and weight carry the point.

### Shape and pictures

- Cards, buttons and pictures are square, as in the app.
- Full circles and large arcs are welcome for photos and diagrams.
- Use a solid line around what matters now, and a dashed or dotted line for what comes later.
- Photos show real factories and real people, darkened towards the text.
- Number items with a small outlined square holding a Plex Mono digit.

### Before you finish

- Can someone get the point in five seconds? If not, cut words.
- Is the heading clearly the first thing you see?
- Are captions quiet enough not to compete?
- Is there only one gradient, and one ember-filled name or number?
