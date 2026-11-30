# The Iron Veil

An unofficial, grimdark fan-made field archive about Imperial Knights and the Assassinorum. The site presents a fictional war campaign through a field-archive interface: soot-dark panels, distressed textures, blood-red signal lighting, and original inline SVG character illustrations. Built with HTML, CSS, and vanilla JavaScript; no build tools or dependencies are required.

## What was built

- **Landing page:** introduces the Iron Veil and its fictional campaign with a custom armored-knight illustration.
- **Personnel archive:** displays four original character dossiers for Imperial Knights and Assassinorum operatives.
- **Campaign tracker:** shows three mission objectives, updates campaign progress, and saves its state in the browser's local storage.
- **Order creed:** closes the page with the shared purpose of the Knight house and the Assassinorum.
- **Responsive layout:** adapts the archive, navigation, and campaign sections for smaller screens.
- **Accessibility details:** includes a skip link, labelled controls, keyboard-friendly dossier dialogs, and reduced-motion support.

## Project files

- `index.html` — page structure, content, and inline SVG illustrations.
- `styles.css` — grimdark theme, responsive layout, and interactive visual states.
- `script.js` — archive filtering and search, dossier dialogs, mobile navigation, and campaign progress.
- `.github/workflows/pages.yml` — deploys the static site to GitHub Pages when changes are pushed to `main`.
- `README.md` — project and setup documentation.

## Run locally

Open `index.html` in a browser, or start a local server from the project directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Interactions

- Filter the personnel archive by order and search by name or role.
- Open each character's dossier for their callsign and mission briefing.
- Secure campaign objectives; progress is saved in the browser.
- Use `/` to jump to archive search and `Escape` to clear it.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) then deploys the site when changes are pushed to `main`; it can also be started manually from the Actions tab.

## Credits

Fan-made, unofficial project; not affiliated with Games Workshop. Character art is original inline SVG and CSS artwork. Google Fonts are loaded from Google Fonts.
