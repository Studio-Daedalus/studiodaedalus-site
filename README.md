# Studio Daedalus website

Static site for studiodaedalus.co.uk: plain HTML, CSS and JavaScript, no build step and no back end. Hosted on GitHub Pages.

## Layout

- `index.html` homepage (the blue-on-white "spec panel + field" design)
- `styles/tokens.css` brand tokens; every colour and font comes from here
- `styles/site.css` homepage styles; `styles/doc.css` policy and support pages
- `scripts/field.js` homepage canvases; `scripts/column-data.js` star-window point cloud (loaded after first paint)
- `privacy/`, `terms/`, `security/`, `support/` pages linked from the Atlassian Marketplace and Google Workspace Marketplace listings
- `toggl-to-sheets/` app page for the Toggl Track to Sheets Google Sheets add-on (its OAuth homepage); not linked from the homepage, by design
- `404.html` uses root-relative paths because GitHub Pages serves it at any depth
- `fonts/` self-hosted Google Fonts (Inter Tight, Michroma, JetBrains Mono, Instrument Serif; SIL Open Font Licence)

## Preview locally

```
python3 -m http.server 8000
```

then open http://localhost:8000.

The previous Next.js "labyrinth" build is kept on the `labyrinth-v2` branch of the private Studio-Daedalus/Daedalus-Website repo.

## Hosting and DNS

- GitHub Pages deploys from `main` at the repo root. The `CNAME` file holds the custom domain; keep it.
- DNS stays at Squarespace (the registrar behind Google Workspace). Website records: four A records on `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `www` CNAME to `studio-daedalus.github.io`.
- Never touch the Google MX, SPF and DKIM records, or the `_github-pages-challenge-Studio-Daedalus` TXT record that verifies the domain for the org.
