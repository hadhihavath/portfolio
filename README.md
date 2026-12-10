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
- Colours and type: the variables at the top of `css/style.css`.
- Résumé: replace `assets/Hadhi_Havath.pdf`.

## Deploy

Push to `main`; `.github/workflows/deploy.yml` publishes to GitHub Pages. `CNAME` points the site at hadhihavath.in.
