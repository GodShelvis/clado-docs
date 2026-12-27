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

## Keeping a task guide current

- Put the first usable result in the opening paragraph. State whether the task requires a model, a local service, a particular build or an existing workspace. Keep a path for readers who only have a file.
- Use the Saturday walk example across both languages. The invitation moves from 09:00 to 09:30 while the forecast stays at 08:00. Test each sample with `clado build walk.md --out walk.html --strict`. Open the output and verify the line between the two cards. Match the case of the target heading.
- Label previews in the relevant section. Check CLI help, menu labels and saving behavior against the target revision. Keep specific version numbers with dated evidence or screenshots. Do not maintain a separate latest-version badge.
- Rehearse recovery in disposable directories. Say which steps write data, which copies are private and how to check the result. Never use personal workspaces in screenshots.
- Keep Chinese and English paths paired, including both sidebars. Update the task page first and link to it from reference pages. Check links from the product README before changing a route.
