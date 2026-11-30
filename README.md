# The Iron Veil

An unofficial, grimdark fan-made field archive about a Freeblade, a Warlord, and the Assassinorum. The site presents a fictional war campaign through a field-archive interface: soot-dark panels, distressed textures, blood-red signal lighting, and original inline SVG character illustrations. Built with HTML, CSS, and vanilla JavaScript; no build tools or dependencies are required.

## What was built

- **Landing page:** introduces the Iron Veil and its fictional campaign with a custom armored-knight illustration.
- **Personnel archive:** displays four original character dossiers for a Freeblade, a Warlord, and Assassinorum operatives.
- **Campaign tracker:** shows three mission objectives, updates campaign progress, and saves its state in the browser's local storage.
- **Order creed:** closes the page with the shared purpose of the Freeblade, Warlord, and Assassinorum.
- **Responsive layout:** adapts the archive, navigation, and campaign sections for smaller screens.
- **Accessibility details:** includes a skip link, labelled controls, keyboard-friendly dossier dialogs, and reduced-motion support.

## Project files

- `index.html` — page structure, content, and inline SVG illustrations.
- `images/` — local SVG artwork for the hero and personnel dossiers.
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

The website files and deployment workflow are in the GitHub repository. To publish the first version:

1. Open the repository's [Pages settings](https://github.com/Spectiis/cis110-workflow-final-projuct-/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open the repository's **Actions** tab and select **Deploy field archive to GitHub Pages**.
4. Choose **Run workflow**, select the `main` branch, and start the workflow.
5. When the run succeeds, visit [https://spectiis.github.io/cis110-workflow-final-projuct-/](https://spectiis.github.io/cis110-workflow-final-projuct-/).

No custom domain is needed. GitHub Pages provides the `github.io` address above; leave the **Custom domain** setting empty.

The workflow is configured to deploy on pushes to `main`. If a push does not start a run, start it manually from the Actions tab as described above.

## Credits

Fan-made, unofficial project; not affiliated with Games Workshop. Character art is original inline SVG and CSS artwork. Google Fonts are loaded from Google Fonts.
