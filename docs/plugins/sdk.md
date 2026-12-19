# 设置表单与 Web SDK

## 让宿主画设置页

插件作者负责定义字段、约束与默认值。宿主负责字号、标签、控件、主题和保存反馈。常规参数用 `configuration.schema.properties`，无需在插件里复制一整套设置 UI。

把这段配置替换到示例的 `configuration`，保留原来的两个键。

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

在 `render(settings)` 中加上下面这一行，就能让密度设置实际改变行间距。开关和行数上限已在示例中使用。

```js
list.style.lineHeight = settings.density === 'compact' ? '1.25' : '1.8'
```

字段可用 `title`、`description`、`placeholder`、`unit`、`order` 和 `group`。常用控件包括 `text`、`textarea`、`switch`、`select`、`radio`、`slider` 和 `number`。滑块需要数值上下界。凭据不要写入默认值、示例、日志或 DOM。不要依赖前端遮罩来保护明文。

也可以用 `kind: "widget"`、`slot: "settings.page"` 和 `definitions/limit.json` 给已有字段指定控件。定义文件如 `{"field":"limit","widget":"slider","unit":"rows"}`。同一字段只选一种声明方式，不能覆盖已有控件或私密字段。

### 范围与继承

宿主先取默认值，再依次应用允许的用户、项目和工作区配置。示例只声明了项目和工作区。同名字段按整体覆盖，对象和数组也一样。显式的 false 与 0 会保留。单插件设置请控制在 64 KB 内。

## SDK 生命周期

1. 页面从宿主加载 `/clado-plugin-sdk.js`，等待 `CladoPlugin.ready`。直接双击 HTML 无法完成握手。
2. 初始绘制读取 `api.settings`。用 `api.onSettingsChange(render)` 接收后续配置并保存返回的取消订阅函数。
3. 用 `api.getContext(['selection'])` 请求授权选区。处理空列表、拒绝授权和当前文档切换。
4. 导出器可以把内容交给 `api.prepareMarkdown(markdown)`，由用户继续导出。插件不直接改写原文。

## 事件与工具

要在任务完成时加载普通视图，将 `activation` 改为 `onEvent`，指定 `event: "task.finished"`，根和该视图都声明 `events.subscribe` 与 `ui.render`。使用 `api.onActivation(handler)` 接收事件，避免重复注册。点击式入口与工作台标签不支持此策略。

工具贡献需要与普通 SDK 视图共用入口，声明输入和输出 Schema，不写 `slot`，贡献权限数组为空。在该视图中按「贡献 ID@能力主版本」注册处理函数。下面的片段应配套放入独立的普通视图插件。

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

调用方先用 `api.listCapabilities()` 查询，再用 `api.call(to, input)` 调用。宿主拒绝时显示明确反馈。不要自行拼接跨窗口消息。参阅 `package/src/server/assets/clado-plugin-sdk.js`。

## 安装工具示例

[下载 Count Tool](/downloads/count-tool.zip) · [源码](https://github.com/GodShelvis/clado-docs/tree/main/examples/count-tool)

工具贡献 ID 需要用点分段。清单写 `check.count`，SDK 注册时需要带上能力的主版本，使用 `check.count@1`，写成单个单词 `count` 会在宿主校验阶段被拒绝。界面加载 SDK，注册成功后显示 **Count tool ready**。

```sh
clado plugin install ./count-tool ./playground
clado plugin list ./playground
clado serve ./playground
```

输入 `{"items":["A","B"]}` 应得到 `{"total":2}`。调用时保持视图打开。找不到能力时检查提供者是否已经挂载、是否成功注册。

### 通过 MCP 验证完整调用

客户端连接启动时输出的 MCP 地址。调用工具 `clado_capabilities`，将下列参数里的工作区替换为本机绝对路径。多个标签页同时打开时，先用 `action: "list"` 查询，再在调用参数中加入对应的 `viewId`。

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

在 MCP 返回结果中读取 `structuredContent.output.total`，本例为 2。注册阶段提示「参数无效」时，检查 `provide` 使用的键是否带了正确的主版本号。
