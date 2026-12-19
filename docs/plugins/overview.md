# 内置功能与插件开发

这里列出的功能和示例都由 Clado 提供。当前没有收录第三方成品插件。你可以用本地目录开发并验证自己的插件。

## 随应用提供的七项能力

运行 `clado plugin list .` 可以看到三个视图和四个界面模块。它们受宿主保护，不通过卸载插件移除。

- [画布、脑图、文档](/syntax/views-and-interactions) 对应 `clado.view.cards`、`clado.view.mindmap`、`clado.view.doc`。
- [品牌与快捷菜单](/plugins/brand) · [视图切换](/plugins/view-controls) · [画布目录](/plugins/directory) · [群聊](/plugins/agent)

## 按目标选开发路径

1. 给卡片添加可勾选的清单，从[第一个插件](/plugins/development)开始。
2. 加入团队、技能、模板、工具或界面挂点，查[清单与扩展点](/plugins/manifest)。
3. 让宿主绘制统一的设置表单，读[配置与 SDK](/plugins/sdk)。
4. 在干净的项目测试，再看[安装、分发和排错](/plugins/marketplace)。
