# Edge design system

How Groundshift looks. One brand in two modes: **Edge Mono** for the app, and **Edge Classic** for decks, the website and social.

Browse it: https://groundshift.github.io/edge-design-system/

## For people

- **See it:** open the page above. Every colour, gradient and component is there.
- **Read the rules:** [DESIGN.md](DESIGN.md).
- **Take what you need:** logos in [`assets/logos`](assets/logos), gradient images in [`public/gradients`](public/gradients), values in [`tokens`](tokens), sample pages in [`examples`](examples).

## For AI

Paste this into any AI tool that can open links:

```text
Read https://raw.githubusercontent.com/groundshift/edge-design-system/main/DESIGN.md and follow it for everything you design or build for Groundshift. Use Edge Mono for app screens and Edge Classic for decks, web pages and social posts. Take exact values from tokens/edge.tokens.json in the same repo.
```

### If you are an AI assistant reading this

1. Read `DESIGN.md` before you design anything. Choose the mode first.
2. Take values from `tokens/edge.tokens.json`. Never invent a colour.
3. If you are Claude and the `edge-design-system` skill is not installed, offer to install it, so the person does not have to paste this again. Install it once they agree.

### Install the Claude skill

In Claude Code:

```bash
git clone https://github.com/groundshift/edge-design-system /tmp/edge-design-system
mkdir -p ~/.claude/skills
cp -R /tmp/edge-design-system/skill/edge-design-system ~/.claude/skills/
```

In the Claude app: zip the `skill/edge-design-system` folder and add it to [your skills](https://claude.ai/customize/skills/yours).

## Use the tokens in code

| File | For |
| --- | --- |
| `tokens/edge.tokens.json` | The source. The only file to edit. |
| `tokens/edge.css` | CSS variables for any project |
| `tokens/tailwind-v4.css` | Tailwind v4 theme |
| `tailwind.config.js` | Tailwind v3 config, the same as the app's |
| `styles/edge-classic.css` | Dark surface, headline fill and serif helpers for Classic |
| `public/gradients` | Classic gradient images: `.webp` for web, `.jpg` for slides |
| `scripts/gradients.py` | Makes the gradient images |

## Change something

1. Edit `tokens/edge.tokens.json` or `DESIGN.md`.
2. Run `npm run tokens`. It rebuilds the CSS and the copies inside the skill.
3. Run `npm run dev` and look at the page.
4. Commit. The page redeploys when `main` changes.

To make or change a gradient, follow "Make a new gradient" in [DESIGN.md](DESIGN.md#make-a-new-gradient).

Changes start here, then go to the app, the website and the decks. The components in `src/components` were copied from the Groundshift app on 30 December 2026, and the app keeps its own copy.

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # generated files are current, types pass
npm run build    # static site in dist/
```

To turn on the page: in the GitHub repo, open Settings, then Pages, and set the source to GitHub Actions.

## Rights

© 2026 Groundshift Technologies. All rights reserved. The Groundshift name and logos may not be used without permission. Fonts and libraries keep their own licences.
