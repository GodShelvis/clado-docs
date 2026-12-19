# 从零开发卡片核对插件

本例给卡片右键菜单增加 **Card Check**。打开后把子标题变成勾选项，显示核对数量。只读取当前选区，关闭后重置，原文保持不变。已用 `cladogram@0.6.1-beta.1` 验证。

![真实插件视图 / Running plugin](/images/plugin-card.png)

[下载完整插件 ZIP](/downloads/card-check.zip) · [查看源文件](https://github.com/GodShelvis/clado-docs/tree/main/examples/card-check)

## 1. 准备一个空项目

先按[安装指南](/guide/getting-started)准备 Node.js 和 Clado。把 ZIP 解压到当前目录，确保 `card-check` 与 `playground` 同级。也可以按下面两段代码手写文件，无需打包器。

```sh
mkdir playground
clado init ./playground
```

在 `playground/.clado/doc/walk.md` 写入以下内容。两个二级标题将成为勾选项。

```md
# Weekend walk

## Station

Meet at two.

## Bookshop

Bring a notebook.
```

## 2. 写清单

创建 `card-check/clado-plugin.json`。根权限和贡献权限都声明渲染与选区读取。配置中的 `need` 表示工作区。两个默认值必须满足字段类型和范围。

<<< @/../examples/card-check/clado-plugin.json

## 3. 实现界面

创建 `card-check/ui/index.html`。等待 SDK 握手，再读取选区。优先取子节点，缺少子节点时按正文行拆分。用文本节点渲染文档内容，避免把 Markdown 当作 HTML 执行。

<<< @/../examples/card-check/ui/index.html

## 4. 安装并实测

```sh
clado plugin install ./card-check ./playground
clado plugin list ./playground
clado serve ./playground --port=49879
```

打开终端显示的网址，右键点 **Station** 所在的卡片正文，选 **打开 · Card Check**。若菜单提示「画布空白处」，请在正文上右键重试。

![右键菜单 / Context menu](/images/plugin-menu.png)

勾选 Station，读数从 `0 / 2` 变为 `1 / 2`。关闭再打开，读数复位。在设置的 **插件与市场 → 已安装** 找到插件，把 Row limit 改为 1，重新打开核对总数。

## 5. 修改与卸载

停止测试服务。安装时会复制文件，修改源目录后要重新安装。以下命令只针对测试项目。

```sh
clado plugin remove guide.card-check ./playground
clado plugin list ./playground
```

当前 `clado plugin create demo.starter ./starter --kind ui` 会生成 v1 示例。这里使用 v2 数组式贡献声明，两种格式不能拼在一起。查看[清单说明](/plugins/manifest)。
