# 源码与模块地图

从[当前版本发布包](https://registry.npmjs.org/cladogram/-/cladogram-0.6.1-beta.10.tgz)开始。改动一个界面时，先看对应模块及其数据入口。

## 页面与组件

- `src/ui/foundation` 提供像素头像、选择器、图标与主题。
- `src/ui/home` 和 `src/ui/lineup` 处理选择项目、任务草稿和临时阵容。
- `src/ui/chat` 与 `plugins/agent/index.js` 协作管理成员、消息与输入。
- `src/ui/workbench` 拆分文件、Diff、任务、终端、工作区设置。
- `src/ui/settings` 与 `plugins/agent/settings` 共同渲染设置中心。

## 文档链路

`src/core` 解析文本，`src/workspace` 处理读写边界，`src/html` 生成三视图。画布连线在 `canvas-wires.js`，脑图分支在 `mindmap-connectors.js`，两者都要在缩放后检查端点。

## 服务与扩展

`src/server/workspace.js` 提供 HTTP 接口，`src/server/agent.js` 连接群聊与模型。插件清单经 `plugin-v2.js` 和 `plugins.js` 校验后再加载。外部插件使用[公开 SDK](/plugins/sdk)，不导入宿主的内部模块。
