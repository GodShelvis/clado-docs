# 清单、挂载点与资源包

从[示例清单](/plugins/development)复制最外层结构。以下片段描述单个贡献。每新增一项，都要核对根权限、贡献权限、入口文件和 ID。

## 清单契约

- 文件必须叫 `clado-plugin.json`。Web v2 使用数值 `manifestVersion: 2`、`apiVersion: 2` 和 `platforms: ["web"]`。
- ID 使用小写点分段，每段以字母开头，如 `studio.notes`。版本使用三段数字。贡献 ID 在包内唯一。
- `configuration.scopes` 至少包含 `project` 和 `need`。具备 SDK 挂载点才能增加 `instance`。
- 顶层权限应等于所有贡献所需权限的并集。多余权限和漏报权限都会被拒绝。

运行 `npm pack cladogram@0.6.1-beta.1` 下载发布包。解压后查看 `package/src/config/plugin-v2.schema.json` 和 `package/src/server/plugin-v2.js`。先通过字段校验，再检查 Web 宿主支持的组合。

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
