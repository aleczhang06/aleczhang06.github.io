# aleczhang06.github.io

Personal site, served at https://aleczhang06.github.io.

Plain HTML and CSS in `public/`; there is no build step. Pushing to `main` runs
`.github/workflows/deploy.yml`, which copies `public/` to the `gh-pages` branch.

Preview locally:

```bash
python3 -m http.server 8000 --directory public
```
