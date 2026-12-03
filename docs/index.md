---
layout: home

hero:
  name: "Clado"
  text: "纯文本即空间画布，为 AI 研发协作而生"
  tagline: "一份标准 Markdown 同时呈现卡片 DAG 调用链、脑图、文档流、SVG 动效与隔离沙盒 UI 原型。内嵌 Pi 1.x SDK 引擎，支持自由多角色空间协同、人设解耦自动注入与代码实时联动。"
  image:
    light: /images/hero-visual-light.svg
    dark: /images/hero-visual-dark.svg
    alt: Clado 概念视觉图：悬浮卡片、语义 Tag 锚点与柔光 AI 协作
  actions:
    - theme: brand
      text: 快速开始 →
      link: /guide/getting-started
    - theme: alt
      text: Pi 1.x 引擎与协作
      link: /ai/vertical-agent
    - theme: alt
      text: 统一设置中心
      link: /ai/configuration-panel

features:
  - title: 工作区大厅与老代码分析
    details: 运行 clado start 进入工作区大厅，自动识别 Git 分支、源码语言与文件数；空仓库提供 3 套分析模板一键读源码生成单向 DAG 架构画布。
  - title: 富媒体三视图液态玻璃画布
    details: 标准 .md 文档无缝切换「卡片 / 脑图 / 文档」，内置 SVG 矢量与轻动效、严格隔离沙盒 UI 原型预览（桌面/手机）、原生音视频与点击全屏放大镜。
  - title: 自由多角色空间协同与同伴通信
    details: 卡片底部一体状态栏按单画布交互触发 30 秒消退（30 分钟兜底）；支持跨主会话唤醒与中途插话，内置 Progress Guard 进展熔断器与卡片级并发自动 Rebase。
  - title: 统一事件总线与周期定时引擎
    details: 内置 6 大类 27 种系统事件与工作区定时调度原语（.clado/automations.json），支持无活跃零 Token 自动跳过、防自触发、防抖合并与全局暂停，由用户或插件自由编排。
  - title: Pi 1.x 运行时、长对话分页与 `/` `@` 命令
    details: 原生基于 @earendil-works/pi-coding-agent 运行，完整支持 `/` 命令与 `@` 引用、精准自动压缩阈值、无限长对话分片分页与底部内存卸载，以及同源外部 /mcp 互联。
  - title: 零闪烁热更新、代码 Diff 与远程安全
    details: 画布原地零闪烁行级 Diff 刷新，点击代码路径滑出右侧源码/Git Diff 抽屉；支持移动端等比缩放与 --remote 全端点（含 /mcp）Token/Bearer 鉴权。
---

<div class="vp-doc" style="max-width: 980px; margin: 48px auto 0; padding: 0 24px;">

## 真实界面一览

### 工作区大厅 & 老代码分析引导
![Clado 工作区大厅](/images/vnext-lobby.png)

![Clado 老代码分析引导](/images/vnext-empty-onboarding.png)

### 液态玻璃空间画布与多角色坞（浅色 / 暗色）
![Clado 浅色液态玻璃画布](/images/vnext-canvas-light.png)

![Clado 暗色烟熏玻璃画布](/images/vnext-canvas-dark.png)

### 统一 5 页签设置中心
![Clado 统一设置中心](/images/vnext-settings.png)

## 三步体验 Clado

```bash
# 1. 安装（需要 Node.js >= 22.19）
npm install -g cladogram@beta --registry=https://registry.npmjs.org/

# 2. 启动工作区大厅，自由选择或新建项目
clado start

# 或直接打开指定项目目录（加 --remote 可安全远程访问）
clado serve /path/to/your-project
```

启动后浏览器打开 `http://127.0.0.1:4317/` 即可进入工作台；外部 AI 客户端接入 `http://127.0.0.1:4317/mcp` 即可同步读写同一画布。

</div>
