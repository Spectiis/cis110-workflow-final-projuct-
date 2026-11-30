# Project instructions

## Project overview

This repository is a static, fan-made field archive. It uses plain HTML, CSS, vanilla JavaScript, and local SVG assets; it has no package manifest, build step, or application framework.

- `index.html` contains the page structure, dossier cards, campaign markup, dialog markup, and original inline artwork.
- `styles.css` contains the design system variables, responsive layouts, component styles, and reduced-motion rules.
- `script.js` contains archive filtering, dossier dialog data and behavior, mobile navigation, keyboard shortcuts, and campaign local-storage state.
- `images/` contains the local SVG artwork used by personnel and Titan cards.
- `.github/workflows/pages.yml` deploys the repository root directly to GitHub Pages on pushes to `main`.
- `README.md` documents local setup and publishing behavior.

## Development workflow

- Keep the site dependency-free. Do not add a framework, package manager, bundler, or build step unless the request explicitly requires one.
- Serve locally with `python3 -m http.server 8000` and open `http://localhost:8000`.
- There is no configured test suite or linter. At minimum, run `node --check script.js`, then serve the site and verify that every changed page, image, and interaction works in a browser.
- Before completing a change, check desktop and mobile layouts. Preserve the existing breakpoints at 1050 px, 700 px, and 370 px.
- After JavaScript changes, verify filtering, search, `/` focus, `Escape` clearing, the mobile menu, the dossier dialog, and campaign progress.

## HTML and content conventions

- Preserve semantic HTML, heading order, landmark structure, the skip link, labelled controls, and descriptive button/link text.
- Keep the fan-made and unofficial status intact, including the Games Workshop disclaimer.
- For a new dossier card, update all relevant surfaces:
  1. Add a `<article class="dossier-card">` in `index.html`.
  2. Set `data-category` and searchable `data-search` values.
  3. Add matching dialog metadata to `records` in `script.js`.
  4. Add or select a local SVG/image asset under `images/`.
  5. Update existing category counts or total-record labels when the total or category count changes.
- Do not leave a card in the HTML without a matching `records` key, or vice versa, unless the record is intentionally incomplete.
- Keep local asset references relative and keep external requests limited to content that the project already uses.

## CSS conventions

- Reuse the variables in `:root` for colors, typography, spacing decisions, borders, and theme effects.
- Follow the existing class naming pattern and keep component styles grouped near their related section rather than introducing a competing style system.
- Use existing `DM Mono`, `Manrope`, `Barlow Condensed`, and fallback fonts instead of introducing a new font or changing the visual identity casually.
- Preserve dark mode contrast and keep interactive states visible for keyboard and pointer users.
- Any hover-only behavior must also have a keyboard-accessible equivalent.
- Preserve `prefers-reduced-motion` behavior; do not add persistent animation or transition effects that ignore that media query.

## JavaScript conventions

- Keep the code framework-free and browser-compatible. Use existing DOM APIs and no new runtime dependencies.
- When changing dossier records, keep `script.js` record fields consistent with the card's name, category, role, callsign, and description.
- Preserve dialog behavior for open, close, backdrop close, and missing records.
- Preserve archive filtering: category filters and search query compose together, hidden cards must remain out of the layout, and the empty state must reflect the visible count.
- Preserve keyboard behavior for `/` and `Escape` without interfering with text input or an open dialog.
- Campaign state is stored under `iron-veil-secured-objectives`. Preserve local-storage validation and graceful fallback behavior if stored data is invalid or storage throws.
- Update campaign markup, `objectiveRows`, progress text, progress width, and `campaignNote` together.
- Surface JavaScript errors with existing `console.warn` patterns for recoverable storage failures; do not silently alter state.

## Deployment

- Keep `.github/workflows/pages.yml` compatible with GitHub Pages: checkout, configure Pages, upload the repository root, and deploy Pages.
- Do not add a build artifact directory or generated output as the deployment source without updating the workflow and README.
- The workflow deploys from `main`; GitHub Pages settings and the workflow are not changed automatically by ordinary site edits.
