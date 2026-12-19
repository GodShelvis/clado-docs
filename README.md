# Clado Official Documentation

Official documentation site for **Clado (`cladogram`)**, built with [VitePress](https://vitepress.dev/) and deployed automatically to GitHub Pages.

- **Online Docs (中文默认 / English)**: https://godshelvis.github.io/clado-docs/
- **npm Package**: https://www.npmjs.com/package/cladogram

## Local Development

```bash
npm install
npm run docs:dev
```

## Production Build

```bash
npm run docs:build
npm run docs:preview
```

## Documentation checks

Run `npm run docs:build` followed by `python3 scripts/check-guide.py` from the repository root.
The check resolves built resources with the GitHub Pages base path, checks locale pairs and parses plugin JSON examples.
Edit source under `examples/` before rebuilding the corresponding ZIP under `docs/public/downloads/`.
Each ZIP should contain one top-level folder named after the example. The check compares every archived file with the source.
