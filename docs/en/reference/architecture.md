# Source and module map

Start with the [published archive](https://registry.npmjs.org/cladogram/-/cladogram-0.6.1-beta.10.tgz). Trace a screen to its module and data entry point before changing it.

## Screens and components

- `src/ui/foundation` supplies pixel avatars, selects, icons and themes.
- `src/ui/home` and `src/ui/lineup` own project selection, task drafts and lineup review.
- `src/ui/chat` and `plugins/agent/index.js` coordinate members, messages and input.
- `src/ui/workbench` separates files, diffs, tasks, terminals and workspace settings.
- `src/ui/settings` and `plugins/agent/settings` render global settings.

## Document pipeline

`src/core` parses source text, `src/workspace` controls file boundaries and `src/html` renders the views. Check endpoints after zooming in both `canvas-wires.js` and `mindmap-connectors.js`.

## Services and extensions

`src/server/workspace.js` serves HTTP. `src/server/agent.js` connects chat with the model runtime. Manifests pass through `plugin-v2.js` and `plugins.js`. External plugins use the [public SDK](/en/plugins/sdk) instead of importing internal host modules.
