---
layout: home

hero:
  name: "Clado"
  text: "纯文本即画布，为 AI 研发协作而生"
  tagline: "一份标准 Markdown 同时呈现卡片调用链、脑图与文档流。内嵌 Pi 1.x SDK 引擎，从工作区大厅、老代码分析、液态玻璃空间画布到多角色设计交付闭环。"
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
    details: 运行 clado start 进入工作区大厅，自动识别 Git 分支、源码语言与文件数；空仓库提供 3 套分析模板一键由主架构师读源码出架构图。
  - title: 三视图同源液态玻璃画布
    details: 同一份标准 .md 文档无缝切换「卡片 / 脑图 / 文档」视图，纯正液态冰晶玻璃与暗色烟熏玻璃质感，零 Emoji 极简图标。
  - title: 内嵌 Pi 1.x SDK + 外部 /mcp
    details: 原生基于 @earendil-works/pi-coding-agent 运行，零阻塞权限弹窗；同时对外暴露 Streamable HTTP /mcp 端点供任意外部 AI 客户端连接。
  - title: 多角色编排与设计交付闭环
    details: 内置主架构师 / 开发落地 / 测试验证 / 归档整理与自定义角色；选中画布卡片或点顶栏「交付产物」一键交接，支持画布快照一键回退。
  - title: 统一 5 页签设置中心
    details: 直写 Pi 原生 ~/.pi/agent/ 目录（auth.json、models.json、mcp.json、skills、prompts、Pi Packages）与项目根目录 AGENTS.md。
  - title: 移动端原样等比缩放
    details: 全部浮层挂载在 #clado-stage 内，窄屏自动按 1280×820 等比缩放居中、零重叠挤乱，支持双指捏合缩放与拖拽平移。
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

# 或直接打开指定项目目录
clado serve /path/to/your-project
```

启动后浏览器打开 `http://127.0.0.1:4317/` 即可进入工作台；外部 AI 客户端接入 `http://127.0.0.1:4317/mcp` 即可同步读写同一画布。

</div>
