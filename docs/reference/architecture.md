# 源码与模块地图

先用 `clado --version` 查当前版本。将 `npm pack cladogram@VERSION` 中的 `VERSION` 换成对应的已发布版本，解压后再沿着界面操作查找模块。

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

## 0.7 预览的工作副本

从 `src/server/assets/canvas-draft.js` 进入 `src/server/canvas-service.js` 和 `src/canvas`。分别核对临时预览、本机提交和磁盘输出。[对照不同版本](/guide/edit-canvas)。
