# Pi 1.x 引擎总览与自由多角色协作

Clado 直接内嵌 **[Pi 1.x SDK（`@earendil-works/pi-coding-agent`）](https://github.com/badlogic/pi-mono)** 作为底层执行内核。Clado 专注做好**液态玻璃空间画布、工作区大厅、自由多角色空间协同与富媒体可视化**，而模型接入、代码读写、Shell 执行、MCP、Skills、Prompt 模板、扩展包与长上下文压缩全部由 Pi 1.x 原生托管。

---

## 一、精简分层架构

```mermaid
flowchart TB
  subgraph UI["Clado 液态玻璃交互层"]
    LOBBY["工作区大厅 & 老代码分析引导"]
    CANVAS["三视图空间画布（卡片 DAG / 脑图 / 文档 + SVG/UI 沙盒 + 底部协同呼吸）"]
    DOCK["右下角自由缩放多角色坞（MRU 排序 · 上下文余量 · 中途插话）"]
    SETTINGS["统一 5 页签设置中心"]
  end

  subgraph BRIDGE["Clado 极薄桥接层（src/agent/）"]
    CFG["pi-config.js\n直连 ~/.pi/agent/、clado-context.md 与 AGENTS.md"]
    TOOLS["clado-tools.js\nclado_* / canvas_objects_* / canvas_focus / ask_user"]
    SESS["pi-bridge.js\n多角色多会话 / 自动租约空间协同 / 实时源码 Diff / 快照回退"]
  end

  subgraph PI["Pi 1.x SDK（@earendil-works/pi-coding-agent）"]
    RT["ModelRuntime（主流官方模型与自定义兼容代理 · auth.json / models.json）"]
    AGENT["createAgentSession（read / edit / write / bash · 零权限弹窗）"]
    ECO["原生生态（mcp.json / skills / prompts / Pi Packages / 自动压缩）"]
  end

  UI --> BRIDGE --> PI
```

![Clado 空间画布与右下角 Pi 多角色坞](/images/vnext-canvas-light.png)

---

## 二、去中心化自由多角色协作（不绑死固定流水线）

Clado **不预设僵化的「必须先设计再点交付」固定流水线**。工作空间里的每个角色都是平等的独立会话，工作流由各角色的专业人设与你的即时指令自由决定：

| 内置专业角色 | 定位 | 专注领域 |
| --- | --- | --- |
| **主架构师（`architect`）** | 架构设计 | 核查源码与模块边界、端到端方案设计、权衡评审与关键决策确认 |
| **开发落地（`developer`）** | 工程实现 | 对照契约精准编码、边界处理、运行构建与测试并同步文档事实 |
| **测试验证（`tester`）** | 质量验收 | 全路径边界查漏、高价值自动化单测/回归测试与真实执行验收 |
| **归档整理（`archivist`）** | 知识沉淀 | 核对已落地事实、清理过时信息、沉淀现状文档 / ADR / 变更记录 |

- **人设与平台工具彻底解耦**：内置与自定义角色的人设提示词**只需写专业流程与质量标准**（例如你新建一个「单元测试专家」，只需写单测规范与断言要求），无需在人设中写任何 Clado 工具用法——平台会自动为所有角色注入 `~/.pi/agent/clado-context.md`！
- **同角色多会话 + MRU 自动排前**：点击角色坞标题可新建、切换、行内重命名、归档或删除会话；底部角色条按「运行中优先 → 最近对话/新建优先」自动排序，刚聊过的会话立刻排在第一位。
- **轮次前画布快照回退**：每轮执行前自动记录画布快照，随时点击角色坞顶部的 `回退` 按钮即可 1 键恢复。

---

## 三、Pi 原生配置与平台上下文目录

Clado 直接读写 Pi 1.x 标准配置目录，你在终端 `pi` 中配置的模型、MCP、Skills 与扩展包在 Clado 中立即可用，反之亦然：

| 路径 | 归属与用途 |
| --- | --- |
| **`~/.pi/agent/clado-context.md`** | **自动注入所有角色的 Clado 核心上下文**（可在设置中心在线查看、编辑或恢复默认） |
| **`~/.pi/agent/clado-reference.md`** | **完整参考手册**（工具参数、模板、Tag、SVG/UI 示例、排障指南，供 AI 按需 `read` 查阅） |
| **`~/.pi/agent/clado-roles.json`** | 自定义专业角色人设清单 |
| **`~/.pi/agent/auth.json`** | 各模型供应商 API Key（前端设置页自动脱敏回显） |
| **`~/.pi/agent/models.json`** | 自定义 Base URL、兼容中转站与本地 Ollama 端点 |
| **`~/.pi/agent/settings.json`** | 默认供应商/模型、思考强度/传输/自动压缩参数与已安装的 Pi Packages |
| **`~/.pi/agent/mcp.json`** / `.pi/mcp.json` | Pi 1.x 原生 MCP 服务器清单 |
| **`~/.pi/agent/skills/`** / `.pi/skills/` | `SKILL.md` 技能目录 |
| **`~/.pi/agent/prompts/`** / `.pi/prompts/` | `/` 斜杠命令 Prompt 模板（输入框敲 `/` 自动补全） |
| **`<项目根目录>/AGENTS.md`** | 项目工程规范与持久记忆，自动注入每次 Pi 会话 |
| **`<项目>/.clado/sessions/`** | Pi 原生 JSONL 会话树与 Clado 画布快照索引 |

---

## 四、深入阅读

- [实时空间协同、底部呼吸与源码 Diff 抽屉 →](/ai/live-collaboration)
- [平台上下文自动注入与项目记忆 →](/ai/memory-and-context)
- [统一 5 页签设置中心指南 →](/ai/configuration-panel)
- [外部 Streamable HTTP MCP 协议 →](/ai/mcp-protocol)
