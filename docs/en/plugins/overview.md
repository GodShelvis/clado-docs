# Built-ins and plugin development

The features and examples listed here come from Clado. This guide currently lists no third-party packages. You can build and test a local plugin of your own.

## Seven protected entries

Run `clado plugin list .` to see three views and four interface modules. The host protects these entries from removal.

- [Canvas, mind map and document](/en/syntax/views-and-interactions) correspond to `clado.view.cards`, `clado.view.mindmap`, and `clado.view.doc`.
- [Brand menu](/en/plugins/brand) · [View switcher](/en/plugins/view-controls) · [Canvas picker](/en/plugins/directory) · [Chat](/en/plugins/agent)

## Choose a development path

1. Add an interactive checklist with [your first plugin](/en/plugins/development).
2. Add a team, skill, template, tool or UI slot with the [manifest guide](/en/plugins/manifest).
3. Use the host’s form controls with [settings and the SDK](/en/plugins/sdk).
4. Test in a clean project using [installation, distribution and troubleshooting](/en/plugins/marketplace).
