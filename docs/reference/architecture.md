# 四层微内核系统架构

Clado 坚持 **「小内核 · 强保护 · 插件即能力容器」** 的四层微内核架构：微内核只保留不可替代的数据安全、解析、总线与沙箱底座；内置能力与第三方扩展全部注册到同一套**工具、选区、键位与上下文菜单总线**上。

![Clado 四层微内核架构图](/images/arch-4layer.svg)

---

## 四层边界与职责划分

| 层级 | 命名空间 | 能否被第三方覆盖 | 权限边界 | 核心职责 |
| --- | --- | :---: | --- | --- |
| **Layer 1 · 微内核** | `clado.host` | ❌ 绝对禁止 | 唯一拥有原子写盘与安全裁决权 | Markdown/Tag 解析与诊断、多子工作区串行写锁、画布运行时与 SSE 总线、**统一工具与动作注册表**、**宿主键位/长按冒泡调度器**、**统一选区与多实例对象总线**、MCP 协议适配器、插件沙箱与权限审计 |
| **Layer 2 · 受保护内置插件** | `clado.*` | ❌ 绝对禁止 | 通过受控宿主接口交互 | 三大视图（`cards` / `mindmap` / `doc`）、内置工具插件（`clado.docs` 文档读写、`clado.canvas` 镜头与视口）、四大交互外壳（`brand` / `view-controls` / `directory` / `agent`） |
| **Layer 3 · 外部插件生态** | `<author>.<name>` | 仅允许显式升级 | 沙箱隔离 + 分级风险审计 | 支持 **纯视图（`ui`）/ 纯工具（`tool`）/ 混合（`hybrid`）/ 执行器（`executor`）**，支持 **单实例与画布多实例（`multi`）**、两级动态上下文菜单与声明式键位 |
| **Layer 0 · 纯文本存储** | 本地文件系统 | Git 版本管理 | 单一事实源 | 标准 `.md`、`.clado/templates`、`.clado/objects`（多实例插件对象）、`.clado/plugins`、`.clado/sessions` |

---

## 统一总线如何串联「人、插件与 AI」？

```mermaid
flowchart LR
  subgraph Triggers["多端触发入口"]
    PC["PC 快捷键 / 右键"]
    MB["移动端长按两级气泡 / 短按多选"]
    AG["内置灵感 Agent（常开渐显）"]
    MCP["外部 AI 客户端（MCP 协议适配层）"]
  end

  BUS["Layer 1 宿主总线\n· 统一工具注册表\n· 统一选区总线（卡片 / Tag / 插件实例 / 子区域）\n· 键位与上下文冒泡调度器"]

  subgraph Plugins["能力提供者（统一插件模型）"]
    P1["内置工具插件\nclado.docs / clado.canvas"]
    P2["内置交互插件\nbrand / directory / agent"]
    P3["外部纯工具 / 执行器\n内网穿透 / ACP Coding"]
    P4["外部画布多实例插件\n便签 / 自定义组件"]
  end

  PC --> BUS
  MB --> BUS
  AG --> BUS
  MCP --> BUS
  BUS --> P1 & P2 & P3 & P4
```

- **对开发者**：只需声明一次插件的「视图 + 工具 + 适用上下文 + 可选键位」，PC 快捷键、手机长按气泡、内置 Agent 和外部 MCP 四端自动打通；
- **对用户**：在「灵感」对话流里看到的每一次工具调用，本质上就是一次透明、可点击定位的插件能力调用；
- **对安全**：所有跨端调用、文件写盘、键位冲突与多源市场安装，全部经过 Layer 1 内核的最小权限审计与沙箱边界校验。

---

## 核心源码模块地图

| 模块目录 | 职责说明 |
| --- | --- |
| `bin/clado.js` | CLI 入口与子命令调度（`serve` / `build` / `init` / `install` / `plugin` / `update`） |
| `src/core/` | 纯无副作用解析引擎：YAML 头拆分、L1–L6 卡片树、统一 Tag 锚点解析与实时诊断 |
| `src/workspace/` | 多子工作区存储引擎：递归扫描、按工作区隔离的并发写锁、原子写盘、跨文档引用重写与多实例对象存储 |
| `src/html/` | 画布编译与浏览器运行时：三大视图、Tag 左侧边槽与连线、画布内双指缩放、两级长按上下文菜单宿主、统一选区渲染与 Lens |
| `src/server/` | HTTP 预览服务、SSE 实时推送、Streamable HTTP MCP 适配器、插件沙箱宿主、统一工具路由与多源插件市场引擎 |
| `src/agent/` | 空间化研发 Agent 内核：OpenAI / Anthropic 双协议流式、4 段式防破缓存上下文与画布基线+增量注入、平级分身非阻塞实时信箱（默认 24h 留存）、`Plan/Act` 读写硬隔离、运行中插话纠偏、检查点回退与三级命令审批门禁 |
| `plugins/` | 四大官方内置 30% 晶透毛玻璃插件包（`brand` / `view-controls` / `directory` / `agent`） |
| `templates/` & `skills/` | 7 套官方研发/测试模板与单文件 AI `SKILL.md` |
