# Settings forms and Web SDK

## Use host-rendered settings

Define fields, constraints and defaults in the plugin. The host supplies typography, labels, controls, themes and save feedback. Describe ordinary options in `configuration.schema.properties` to reuse the host UI.

Replace the sample’s `configuration` with this object. Both original keys remain present.

```json
{
  "scopes": [
    "project",
    "need"
  ],
  "schema": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "showCount": {
        "type": "boolean",
        "title": "Show progress",
        "x-widget": "switch"
      },
      "limit": {
        "type": "integer",
        "title": "Row limit",
        "minimum": 1,
        "maximum": 40,
        "x-widget": "slider"
      },
      "density": {
        "type": "string",
        "title": "Density",
        "enum": [
          "compact",
          "normal"
        ],
        "enumLabels": [
          "Compact",
          "Normal"
        ]
      }
    }
  },
  "defaults": {
    "showCount": true,
    "limit": 12,
    "density": "normal"
  }
}
```

Add the following line to `render(settings)` to apply the density. The original example already handles the switch and row limit.

```js
list.style.lineHeight = settings.density === 'compact' ? '1.25' : '1.8'
```

Use `title`, `description`, `placeholder`, `unit`, `order` and `group` for presentation. Common widgets include `text`, `textarea`, `switch`, `select`, `radio`, `slider` and `number`. Sliders need numeric bounds. Keep secrets out of defaults, examples, logs and the DOM. A masked input alone does not protect plaintext.

Alternatively declare a `widget` contribution at `settings.page` pointing to `definitions/limit.json` with `{"field":"limit","widget":"slider","unit":"rows"}`. Do not specify the widget twice or override a private field.

### Scope and inheritance

The host starts with defaults and applies enabled layers in order, from user to project to workspace. The example declares only project and workspace. Each field is replaced as a whole, including objects and arrays. Explicit false and zero remain meaningful. Keep the settings payload within 64 KB.

## SDK lifecycle

1. Load `/clado-plugin-sdk.js` from the host and await `CladoPlugin.ready`. Opening HTML directly cannot complete the handshake.
2. Render `api.settings` initially. Subscribe with `api.onSettingsChange(render)` and save the returned unsubscribe callback.
3. Request an authorized selection with `api.getContext(['selection'])`. Handle empty results, rejected calls and document changes.
4. Exporters can hand content to `api.prepareMarkdown(markdown)` for user-controlled export. This does not rewrite the original.

## Events and tools

For a regular view that loads after task completion, set `activation` to `onEvent` and `event` to `task.finished`. Grant `events.subscribe` and `ui.render` on both the manifest and the view. Subscribe once with `api.onActivation(handler)`. Action slots and workbench tabs cannot use this strategy.

Tools share an entry with a regular SDK view. Declare input and output schemas, omit `slot`, and give the tool an empty permission array. Register each handler as ID@major in that view. Use this pair in a separate regular view plugin.

```json
{
  "kind": "tool",
  "id": "check.count",
  "title": "Count items",
  "activation": "onDemand",
  "entry": "ui/index.html",
  "permissions": [],
  "inputSchema": {
    "type": "object",
    "properties": {
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "required": [
      "items"
    ],
    "additionalProperties": false
  },
  "outputSchema": {
    "type": "object",
    "properties": {
      "total": {
        "type": "integer"
      }
    },
    "required": [
      "total"
    ],
    "additionalProperties": false
  }
}
```

```js
CladoPlugin.ready.then(async api => {
  await api.provide({
    'check.count@1': ({ items }) => ({ total: items.length })
  })
  document.querySelector('output').textContent = 'Count tool ready'
}).catch(error => { document.body.textContent = error.message })
```

Discover providers with `api.listCapabilities()` before sending `api.call(to, input)`. Handle rejection clearly. Use the SDK for messaging. See the `package/src/server/assets/clado-plugin-sdk.js`.

## Install the tool example

[Download Count Tool](/downloads/count-tool.zip) · [Source](https://github.com/GodShelvis/clado-docs/tree/main/examples/count-tool)

Use a dotted capability ID such as `check.count`. Declare `check.count` in the manifest and register `check.count@1` with the SDK. The suffix is the capability major version. A single word such as `count` fails the host capability check. The view loads the SDK and shows **Count tool ready** after registration.

```sh
clado plugin install ./count-tool ./playground
clado plugin list ./playground
clado serve ./playground
```

Test input `{"items":["A","B"]}` should return `{"total":2}`. Keep the view open while calling it. If it is missing, check that the provider was mounted and the capability registered.

### Test the complete call over MCP

Connect your client to the MCP URL printed by Clado. Call `clado_capabilities` with these arguments. Replace the workspace with an absolute path. When multiple tabs serve the same workspace, use `action: "list"` first and supply the matching `viewId` in the call.

```json
{
  "workspace": "/absolute/path/to/playground",
  "action": "call",
  "to": {
    "pluginId": "guide.count-tool",
    "capability": "check.count",
    "major": 1
  },
  "input": {
    "items": [
      "A",
      "B"
    ]
  }
}
```

Inspect `structuredContent.output.total` in the MCP result. It should be 2. If registration returns an invalid parameters error, compare the key passed to `provide` with the capability name and major version.
