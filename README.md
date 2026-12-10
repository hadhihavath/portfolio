# hadhihavath.in

Personal portfolio of Muhammed Hadhi Havath. Plain HTML, CSS and JavaScript — no build step.

## Run locally

```
python -m http.server 8080
```

Then open http://localhost:8080.

## Edit content

- Text, work, experience, contact: `index.html`
- GitHub section: pulled live from the GitHub API at page load (cached in the browser for 6 hours).
  Titles, categories and descriptions for each repo live in `js/repos.js`; new repos show up automatically.
  To hide a repo, add its name to `HIDDEN_REPOS`.
- Colours and type: the variables at the top of `css/site.css`.
- Résumé: edit the content in `tools/build_resume.py`, run `python tools/build_resume.py`
  (needs `pip install reportlab`), then bump the `?v=` on the résumé links in `index.html`.

## Deploy

Push to `main`. hadhihavath.in is served by Hostinger, which pulls the repo on push
(the GitHub Pages workflow also runs, but the domain points at Hostinger).

**After editing CSS or JS, bump the `?v=` number** on the `<link>` and `<script>` tags at the
bottom/top of `index.html` (e.g. `?v=3` → `?v=4`). Hostinger's CDN tells browsers to cache
CSS/JS for 7 days, so without a new URL visitors keep the old file.
