# 清单、挂载点与资源包

从[示例清单](/plugins/development)复制最外层结构。以下片段描述单个贡献。每新增一项，都要核对根权限、贡献权限、入口文件和 ID。

## 清单契约

- 文件必须叫 `clado-plugin.json`。Web v2 使用数值 `manifestVersion: 2`、`apiVersion: 2` 和 `platforms: ["web"]`。
- ID 使用小写点分段，每段以字母开头，如 `studio.notes`。版本使用三段数字。贡献 ID 在包内唯一。
- `configuration.scopes` 至少包含 `project` 和 `need`。具备 SDK 挂载点才能增加 `instance`。
- 顶层权限应等于所有贡献所需权限的并集。多余权限和漏报权限都会被拒绝。

运行 `npm pack cladogram@beta` 下载发布包。解压后查看 `package/src/config/plugin-v2.schema.json` 和 `package/src/server/plugin-v2.js`。先通过字段校验，再检查 Web 宿主支持的组合。

## 在设置中显示字段

宿主按照 `configuration.schema.properties` 生成配置表单。插件列表会显示字段数，悬停可查看字段名称。没有声明属性时，列表隐藏配置按钮。请为每一项填写 `title` 和 `description`，用 `required` 标记必填项。脚本需要的变量映射应随插件提供，用户只需填写表单。

## 声明插件依赖

在 v1 或 v2 的 `clado-plugin.json` 顶层加入 `"dependencies": ["acme.notes", "acme.search"]`。如需指定版本范围，可以改用下面的写法。

```json
{
  "dependencies": {
    "acme.notes": "^1.2.0",
    "acme.search": "*"
  }
}
```

在设置中添加包含依赖插件的目录或索引。Clado 会从已启用的来源查找缺少的插件并展示来源、版本和权限。选 **一起安装** 会联动安装可用项。选 **仅安装当前插件** 或按 Esc 仍会安装主插件。已有版本不会被自动替换，缺少依赖可能让部分功能暂时不可用。这里只填写 Clado 插件 ID。

命令行也会从插件的同级目录查找依赖。出现提示时按回车只装主插件，输入 `y` 一起安装。非交互模式默认只装主插件，使用 `clado plugin install ./starter ./project-a --with-dependencies` 可明确同意联动安装。

## 选择挂载点

| 类型 | 插槽 | 行为 |
|---|---|---|
| `view` | `app.topbar`、`app.status` | 顶部或底部视图 |
| `view` | `canvas.top-left`、`canvas.top-right`、`canvas.bottom-left`、`canvas.bottom-right`、`canvas.overlay` | 画布挂载点 |
| `view` | `workbench.tab` | 独立工具页，仅允许 `ui.render` |
| `view` | `chat.composer`、`room.menu`、`card.action`、`settings.page` | 用户点击入口再打开 |
| `card` | `card.view`、`card.inspector` | 卡片内视图或侧边检查器 |
| `exporter` | `card.export` | 处理选区并准备 Markdown 导出 |

选区类卡片和导出器必须提供 `fallback: "markdown"`，只使用 `ui.render` 和 `canvas.selection.read`。需要整份画布的普通视图请单独成包，同一包的普通挂载点需要一致的 `canvas.read` 权限。

## 仅改变外观

要给卡片加标记，可用下面的贡献和 `definitions/review.json`，无需运行脚本。颜色使用六位十六进制，文字最多 24 字符。其他声明式插槽包括 `edge.style`、`canvas.background`、`document.block` 和 `card.view`。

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

## 打包专家、团队与技能

资源按声明的相对路径读取。下面的资源使用空权限数组。专家用 `preferredSkills` 引用技能，团队的 `leadRoleId` 应在 `memberRoleIds` 中。把模板交给团队。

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

## 跑通完整资源包

[下载 Field Kit](/downloads/field-kit.zip) · [查看六项贡献的源码](https://github.com/GodShelvis/clado-docs/tree/main/examples/field-kit)

解压到测试项目旁。这个示例包含技能、命令、模板、专家、团队和卡片标记。对照清单逐项查看文件，安装后核对包 ID，再打开画布查看 Review 标记。

```sh
clado plugin install ./field-kit ./playground
clado plugin list ./playground
clado serve ./playground
```

![Field Kit · Review](/images/kit.png)

<<< @/../examples/field-kit/clado-plugin.json

## 高权限资源

`hook` 只接受提示词类型和 `events.subscribe`。MCP 定义只能在 `command` 与 `url` 中选一种，声明 `mcp.invoke` 以及对应的 `process.run` 或 `network.fetch`。`executor` 需要非空命令和 `process.run`。连接器和执行器默认禁用，审查来源与实际命令后再启用。

## 本地 v1 命令钩子

下面是独立的 v1 插件。安装审计会标记为高风险，因为命令以本机用户权限执行。安装前请审阅源码。Web v2 的钩子仍然只支持提示词。将以下内容保存为 `clado-plugin.json`。Windows 下命令改为 `node "%CLADO_PLUGIN_DIR%/scripts/event.cjs"`，写入 JSON 时转义双引号。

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

工作目录仍是当前工作区。标准输入是一条 JSON 事件。用户输入读 `prompt` 或 `text`，工具调用读 `toolName` 和 `input`。环境变量有 `CLADO_HOOK_EVENT`、`CLADO_WORKSPACE`、`CLADO_PLUGIN_DIR` 和当前插件合并配置 `CLADO_PLUGIN_CONFIG_JSON`。不要把提示词或凭据写入日志。

目录安装会保留 `roles.json`、`agents.json`、`experts.json`、`clado-role.json`，以及 `agents/`、`roles/`、`experts/` 下的直接子文件（Markdown 和 JSON）。脚本放到 `scripts/` 或 `hooks/`，不要使用符号链接。旧包缺文件时请重新安装。v1 显示已安装后无需再次启用，原地更新与回滚仅支持 v2。

## 工作副本组件 · 0.7 预览

需要把组件保存到画布时，在 v2 清单的 `canvasBlocks` 数组里添加以下条目。还需要在包内提供对应的渲染文件。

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

1. 渲染文件路径必须在插件包内。设置 `additionalProperties: false`，用声明的属性规则校验默认值。保存的版本要与属性规则版本匹配。
2. 使用一次性握手和实例端口。沙盒仅允许脚本运行，保持同源访问与网络连接禁用。
3. 只对当前实例、当前版本提出 `element.patch`。收到 `commit` 后再记录结果，`preview` 可能取消。
4. 停用插件后检查原属性仍保留。给组件提供可单独阅读的降级正文，并核对离线导出。
