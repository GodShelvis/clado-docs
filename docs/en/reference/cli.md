# CLI reference

These examples target `cladogram@0.6.1-beta.15`. Install with `npm install -g cladogram@beta`. Check the local version and help.

```sh
clado --version
clado --help
clado changelog
```

## Open projects

```sh
clado start
clado start ./project-a ./project-b
clado init ./project-a
clado serve ./project-a --port=0 --mode=mindmap --theme=dark --json
clado serve ./project-a --agent=off
```

Run each line separately. Create the directory before `init`. Port 0 requests a free port. Valid modes are `cards`, `mindmap` and `doc`. Specify an entry relative to the document root with `--entry=route.md`.

## Export and validate

```sh
clado build ./project-a --out ./review.html --strict
clado build ./project-a --split
```

`--strict` treats warnings as errors. `--split` builds separate documents. See [diagnostics](/en/syntax/templates-and-diagnostics).

## Skills, plugins and updates

```sh
clado install --list
clado install . --to agents --dry-run
clado plugin list ./project-a
clado plugin create demo.starter ./starter --kind ui
clado plugin install ./starter ./project-a
clado plugin remove demo.starter ./project-a
clado update --check
```

Use `clado install` for external client skills and `clado plugin install` for local plugin folders. To stay on the beta channel use `npm install -g cladogram@beta`.

The CLI also checks sibling directories. Press Enter to install only the selected plugin or type `y` to include available dependencies. Non-interactive installs default to the selected plugin. Run `clado plugin install ./starter ./project-a --with-dependencies` to opt in explicitly.
