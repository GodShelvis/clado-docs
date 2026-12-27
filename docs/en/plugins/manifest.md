# Manifests, slots and resource packs

Copy the outer structure from the [working manifest](/en/plugins/development). The snippets below are individual contributions. Check both permission lists, the entry file and the ID for every new contribution.

## Manifest contract

Name the file `clado-plugin.json`. Use numeric `manifestVersion: 2`, `apiVersion: 2` and `platforms: ["web"]`. Use a dotted lower-case ID such as `studio.notes`, with each segment starting with a letter. Use a three-part numeric version and unique contribution IDs. Include both `project` and `need` scopes. Only SDK mounts support `instance`. Top-level permissions must match the union of contribution permissions.

Download the published package with `npm pack cladogram@beta`. Extract the archive and compare `package/src/config/plugin-v2.schema.json` with the Web adapter in `package/src/server/plugin-v2.js`. The adapter accepts only implemented combinations.

## Show fields in settings

The host builds the form from `configuration.schema.properties`. The plugin list shows a field count and reveals field names on hover. An empty schema hides the configuration button. Give each property a `title` and `description` and list mandatory keys in `required`. Ship variable mappings with the plugin so users only need to fill in the form.

## Declare plugin dependencies

Add `"dependencies": ["acme.notes", "acme.search"]` at the top level of a v1 or v2 `clado-plugin.json`. To specify version ranges, use the following form.

```json
{
  "dependencies": {
    "acme.notes": "^1.2.0",
    "acme.search": "*"
  }
}
```

Add the directory or index containing the dependencies in Settings. Clado lists missing plugins from enabled sources with their versions, sources and permissions. Choose **一起安装** to include available plugins. Choose **仅安装当前插件** or press Esc to install just the selected plugin. Installed versions remain unchanged. Some features may be unavailable without their dependencies. Use only Clado plugin IDs here.

The CLI also checks sibling directories. Press Enter to install only the selected plugin or type `y` to include available dependencies. Non-interactive installs default to the selected plugin. Run `clado plugin install ./starter ./project-a --with-dependencies` to opt in explicitly.

## Choose a slot

| Kind | Slot | Behavior |
|---|---|---|
| `view` | `app.topbar`, `app.status` | Top or bottom view |
| `view` | `canvas.top-left`, `canvas.top-right`, `canvas.bottom-left`, `canvas.bottom-right`, `canvas.overlay` | Canvas mount |
| `view` | `workbench.tab` | Separate panel, only `ui.render` |
| `view` | `chat.composer`, `room.menu`, `card.action`, `settings.page` | Click to open |
| `card` | `card.view`, `card.inspector` | Inline card or inspector |
| `exporter` | `card.export` | Prepare a selection for Markdown export |

Selection-based cards and exporters require `fallback: "markdown"`, `ui.render` and `canvas.selection.read`. Keep full-document views in a separate package. Ordinary mounts in one package must agree on `canvas.read`.

## Declarative styling

Add a badge with this contribution and `definitions/review.json`. No script is needed. Use a six-digit hex color and a label of up to 24 characters. Other declarative slots include `edge.style`, `canvas.background`, `document.block` and `card.view`.

```json
{
  "id": "review",
  "kind": "card",
  "slot": "card.badge",
  "title": "Review",
  "entry": "definitions/review.json",
  "activation": "onDemand",
  "permissions": [
    "ui.render"
  ],
  "fallback": "markdown"
}
```

```json
{
  "color": "#2474b8",
  "label": "Review"
}
```

## Bundle experts, teams and skills

Resources load from their declared relative paths. These resources use empty permission arrays. An expert can reference skills via `preferredSkills`. Include the team lead in `memberRoleIds` and assign templates to the team.

```text
skill     skills/check-source/SKILL.md
command   commands/check.md
template  templates/source-notes.md
persona   definitions/role.json
team      definitions/team.json
```

```json
{
  "id": "sources",
  "kind": "team",
  "title": "Sources",
  "entry": "definitions/team.json",
  "activation": "onDemand",
  "permissions": []
}
```

```json
{
  "leadRoleId": "proofreader",
  "memberRoleIds": [
    "proofreader"
  ],
  "templates": [
    "source-notes"
  ],
  "guidance": "Keep the source for each finding."
}
```

## Run the complete resource pack

[Download Field Kit](/downloads/field-kit.zip) · [View its six contributions](https://github.com/GodShelvis/clado-docs/tree/main/examples/field-kit)

Extract the archive beside the test project. The pack combines a skill, command, template, expert, team and a declarative badge. Check the six entries against their files. After installation confirm the package ID, then open the canvas to look for Review.

```sh
clado plugin install ./field-kit ./playground
clado plugin list ./playground
clado serve ./playground
```

![Field Kit · Review](/images/kit.png)

<<< @/../examples/field-kit/clado-plugin.json

## Privileged resources

A `hook` must be a prompt with `events.subscribe`. MCP definitions specify exactly one of `command` or `url` and require `mcp.invoke` plus `process.run` or `network.fetch` respectively. An `executor` requires a command and `process.run`. Connectors and executors start disabled. Review their source and commands first.

## Local v1 command hooks

The installer marks this standalone v1 example as high risk because it runs a local process with your account permissions. Review the source before installing it. Web v2 hooks remain prompt-only. Save the following as `clado-plugin.json`. On Windows replace the command with `node "%CLADO_PLUGIN_DIR%/scripts/event.cjs"`, escaping quotes in JSON.

```json
{
  "manifestVersion": 1,
  "id": "local.review",
  "name": "Review",
  "version": "1.0.0",
  "engines": { "clado": "*" },
  "protocols": ["1.0"],
  "configuration": {
    "schema": { "type": "object", "properties": { "label": { "type": "string" } } },
    "defaults": { "label": "Review" }
  },
  "contributes": {
    "hooks": [{
      "type": "command",
      "event": "UserPromptSubmit",
      "command": "node \"$CLADO_PLUGIN_DIR/scripts/event.cjs\""
    }]
  }
}
```

`scripts/event.cjs`

```js
const fs = require('node:fs')
const event = JSON.parse(fs.readFileSync(0, 'utf8'))
const config = JSON.parse(process.env.CLADO_PLUGIN_CONFIG_JSON || '{}')
if (event.prompt?.trim()) {
  console.log(JSON.stringify({ additionalContext: config.label }))
}
```

The working directory remains the workspace. Standard input contains one JSON event. Read `prompt` or `text` for user input, and `toolName` and `input` for tool calls. The environment provides `CLADO_HOOK_EVENT`, `CLADO_WORKSPACE`, `CLADO_PLUGIN_DIR` and the current plugin’s merged `CLADO_PLUGIN_CONFIG_JSON`. Never log prompts or credentials.

Directory installation includes `roles.json`, `agents.json`, `experts.json`, `clado-role.json`, direct Markdown and JSON files under `agents/`, `roles/` or `experts/` and scripts under `scripts/` or `hooks/`. Symlinks are rejected. Reinstall old packages to restore missing files. An installed v1 plugin does not require a second enable step. In-place upgrade and rollback are limited to v2.

## Working copy components · 0.7 preview

Register a saved component as an item in the v2 manifest’s `canvasBlocks` array. This fragment requires a renderer inside your package.

```json
{
  "id": "survey",
  "schemaVersion": 1,
  "renderer": "views/survey.html",
  "propsSchema": {
    "type": "object",
    "properties": {
      "caption": { "type": "string", "maxLength": 80 }
    },
    "additionalProperties": false
  },
  "defaults": { "caption": "反馈" },
  "anchors": ["option"],
  "snapshot": ["png"],
  "summary": true
}
```

1. Keep the renderer path inside the package. Set `additionalProperties` to false. Validate defaults against the schema. The saved version matches the schema version.
2. Use the one-time handshake and the instance port. The sandbox allows scripts only. Keep same-origin access and network connections disabled.
3. Propose `element.patch` only for this instance and the current revision. Wait for `commit` before recording a result. A `preview` can be cancelled.
4. Check that disabling the plugin keeps the original properties. Include useful fallback text and verify the offline export.
