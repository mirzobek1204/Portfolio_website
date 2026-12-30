# Mirzobek Qurbanbayev · Portfolio 3.1

[Live portfolio](https://mirzobek1204.github.io/Portfolio_website/) · [Résumé](resume/Mirzobek-Qurbanbayev.pdf) · [Project evidence](docs/PROJECTS.md) · [Verification](docs/QA.md)

I’m an Artificial Intelligence student at Al-Khwarizmi University in Urgench. This site brings together eight projects, from a Python study bot to a movie player. Open a project to browse screenshots, try the local demo or read the engineering notes.

![Dark desktop homepage with an interactive mathematical wave](docs/desktop.png)

[Mobile](docs/mobile.png) · [Navigation](docs/menu.png) · [Light theme](docs/light.png) · [Interactive projects](docs/projects.jpg) · [Case study](docs/case.jpg)

## Local preview

The first two cards feature CINEMA and Qaroqchi Pizza for web and Android. Each APK button opens its official GitHub release asset. Qaroqchi Pizza links to the Render storefront and its V3.1 candidate source (Android v2.0.3 tag); older screenshots are labeled separately.

To preview without installing dependencies, use Node.js 24 or newer and run `node scripts/build.mjs` followed by `node scripts/serve.mjs`. Visit [Selected projects](http://127.0.0.1:4173/#projects). Public links need an internet connection.

## Explore

- Run or copy one of four fixed JavaScript examples. Run uses only the profile links in the static page. The preview link works independently of pop-up permissions.
- Draw walls or drag the endpoints to compare BFS, Dijkstra and A* on a uniform-cost grid. With the grid focused, use arrow keys, Space to toggle walls, S for start and F for finish. Search time excludes animation.
- Step through five sorting algorithms or change playback speed. Merge sort counts writes to the working array. The other four count swaps.
- Adjust two inputs, two weights and the hidden activation in a small untrained neural network. The diagram updates live. View code shows the actual functions used by each experiment.
- Press **Ctrl K** or **⌘ K** to find a section, project or action. On a phone, open **Commands** in the navigation menu. The arrow keys, Enter and Escape work in the palette.
- Try a simulated player, clinic queue, study dashboard, apartment search, pizza cart, salary chart, expense tracker and bot exercise. These examples run locally and never submit information.
- Switch themes or use the system preference. Pause the rotating availability text at any time. Reduced motion also disables the wave’s pointer response and search animation.
- Read the [printable HTML résumé](resume/index.html) or download the [editable Word version](resume/Mirzobek-Qurbanbayev.docx).

## Local development

Use Node.js 24 or newer. The static build uses the Node standard library. Browser checks and asset generation use development packages and installed Google Chrome.

```sh
npm ci
npm run build
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/). The server binds to loopback and serves `dist/`. Set `PORT` to change the port. Rebuild and reload after editing. The browser needs HTTP for ES modules.

## Source map

| Path | Purpose |
| --- | --- |
| `src/data.mjs`, `src/notes.mjs` | Profile, rotating messages, skills, project records, objectives and lessons |
| `scripts/build.mjs` | Static HTML, metadata, icon sprite, cards and native dialogs |
| `scripts/playground.mjs` | Experiment selector, editor and interactive controls |
| `src/network.mjs`, `src/lab.mjs`, `src/algorithms.mjs`, `src/wave.mjs` | Local experiments, algorithms, status rotation and procedural canvas surface |
| `src/app.mjs` | Navigation, palette, sharing, filters, history and theme preferences |
| `src/previews.mjs`, `src/demos.mjs` | Sample data, interface templates and demo interactions |
| `style.css`, `demos.css` | Responsive layout, color tokens, typography and project-specific styles |
| `media/` | Fonts, licenses, SVGs, real screenshots, illustrative media and sharing card |
| `resume/` | Downloadable and printable files |
| `docs/` | Review notes, browser captures and Lighthouse results |

## Updating the site

**Profile.** Edit `profile` in `src/data.mjs`, then check the About, education and contact text in `scripts/build.mjs`. Keep the headline, location, institution and summary consistent with the résumé. The public activity list is a dated snapshot. Update its dates after reviewing the repositories.

**Projects.** Add a record with a unique lowercase ID, category groups, stack, development status and case study text. Add an objective and lesson in `src/notes.mjs`. The filters and palette follow the records. Only set `repo`, `role` or `live` with evidence. Add an entry to `demos()`, scope handlers to its stage and style it in `demos.css`. Set the gallery captions, add corresponding WebP images, then check the cover crop and responsive widths. Use trusted source content only.

**Logo.** Edit the path in `media/mark.svg` using the existing 40 × 32 viewBox. The build reuses the path in the navigation and footer. With the preview server running, run `npm run build`, `npm run social` and `npm run build` again to refresh the sharing card and deployment files.

**Résumé.** Edit `scripts/resume.py` and shared profile details. Use Python 3 with `python-docx` and PyMuPDF installed. The generator overwrites the Word and HTML files. Keep manual Word changes in the source before regenerating.

```sh
python -m pip install python-docx pymupdf
python scripts/resume.py
npm run resume:pdf
python -c "import pymupdf as pdf; d=pdf.open('resume/Mirzobek-Qurbanbayev.pdf'); assert len(d)==1; d[0].get_pixmap().save('resume-preview.png')"
node -e "require('sharp')('resume-preview.png').webp({quality:90}).toFile('media/resume.webp')"
npm run build
```

Verify the print layout, links and selectable text. Keep examination participation unscored in every public format.

## Testing

Run these commands sequentially with the local server running. The QA suite refreshes screenshots under `docs/`. Lighthouse writes a local lab report. Close other browser tests when measuring performance.

```sh
npm run check
npm test
npm run smoke
npm run audit:site
```

Set `URL_BASE` to the hosted URL with a trailing slash to run `npm run smoke` against a deployment. Playwright uses Chrome. Axe checks sampled states and cannot replace manual keyboard and visual review.

## Deployment

GitHub Pages serves this repository under `/Portfolio_website/`. Build before committing so the root `index.html`, relative styles, modules, media and résumé files are current. Push to `main` and verify the published site. To deploy a separate static artifact use the contents of a clean `dist/`. Keep the canonical URL and Open Graph paths in sync with the host.

The legacy `assets/` directory remains in repository history and is excluded from the build. No browser API key, database, third-party font request or GitHub API request is required.

## Credits

Inter and IBM Plex Mono are locally bundled under the SIL Open Font License. Interface paths come from Lucide. Technology marks come from Simple Icons under CC0 and remain trademarks of their respective owners. License files are in `media/`. The geometric M and procedural wave are original. The fictional ORBITAL artwork illustrates a playback simulation. See the [source notes](docs/PROJECTS.md) for screenshot provenance.
