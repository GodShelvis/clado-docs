# Build a card checklist from scratch

This example adds **Card Check** to the card context menu. It turns child headings into a checklist with a live counter. It reads the selection, resets on close and leaves the source untouched. Tested with `cladogram@0.6.1-beta.1`.

![真实插件视图 / Running plugin](/images/plugin-card.png)

[Download the complete plugin](/downloads/card-check.zip) · [View source](https://github.com/GodShelvis/clado-docs/tree/main/examples/card-check)

## 1. Create a clean project

Follow the [installation guide](/en/guide/getting-started) for Node.js and Clado. Extract the ZIP beside `playground` or create the two files below by hand. No bundler is required.

```sh
mkdir playground
clado init ./playground
```

Save this text as `playground/.clado/doc/walk.md`. The two second-level headings become the checklist items.

```md
# Weekend walk

## Station

Meet at two.

## Bookshop

Bring a notebook.
```

## 2. Write the manifest

Create `card-check/clado-plugin.json`. Both permission lists declare rendering and selection access. The configuration scope `need` represents a workspace. Both defaults must satisfy the field types and bounds.

<<< @/../examples/card-check/clado-plugin.json

## 3. Implement the view

Create `card-check/ui/index.html`. Wait for the SDK handshake before requesting the selection. Prefer child nodes and fall back to body lines. Render document content with text nodes to avoid interpreting Markdown as executable HTML.

<<< @/../examples/card-check/ui/index.html

## 4. Install and test

```sh
clado plugin install ./card-check ./playground
clado plugin list ./playground
clado serve ./playground --port=49879
```

Open the printed URL. Right-click the card body near **Station** and choose **打开 · Card Check**. If the menu describes blank canvas space, right-click the body text again.

![右键菜单 / Context menu](/images/plugin-menu.png)

Check Station. The counter changes from `0 / 2` to `1 / 2`. Close and reopen to reset. Under **插件与市场 → 已安装**, change Row limit to 1 and reopen to check the total.

## 5. Iterate and remove

Stop the test server. Installation copies the source files. Reinstall after editing. The following commands affect only the test project.

```sh
clado plugin remove guide.card-check ./playground
clado plugin list ./playground
```

The current `clado plugin create demo.starter ./starter --kind ui` generates a v1 scaffold. This tutorial uses a v2 contribution array. Keep the two formats separate. See the [manifest guide](/en/plugins/manifest).
