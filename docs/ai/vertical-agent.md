# Pi 1.x 引擎总览与多角色协作

Clado vNext 彻底舍弃沉重的自研 Agent Harness，直接内嵌 **[Pi 1.x SDK（`@earendil-works/pi-coding-agent`）](https://github.com/badlogic/pi-mono)** 作为底层执行内核。Clado 专注做好**液态玻璃空间画布、工作区大厅、多角色编排与设计→交付流转**，而模型接入、代码读写、Shell 执行、MCP、Skills、Prompt 模板、扩展包与长上下文压缩全部由 Pi 1.x 原生托管。

---

## 一、精简分层架构

```mermaid
flowchart TB
  subgraph UI["Clado 液态玻璃交互层"]
    LOBBY["工作区大厅 & 老代码分析引导"]
    CANVAS["三视图空间画布（卡片 / 脑图 / 文档 + 便签）"]
    DOCK["右下角多角色坞 + 顶栏「交付产物」"]
    SETTINGS["统一 5 页签设置中心"]
  end

  subgraph BRIDGE["Clado 极薄桥接层（src/agent/）"]
    CFG["pi-config.js\n直连 ~/.pi/agent/ 与 AGENTS.md"]
    TOOLS["clado-tools.js\nclado_* / canvas_objects_* / canvas_focus / ask_user"]
    SESS["pi-bridge.js\n角色会话 / 画布快照回退 / 单向 Handoff"]
  end

  subgraph PI["Pi 1.x SDK（@earendil-works/pi-coding-agent）"]
    RT["ModelRuntime（1,700+ 模型 · auth.json / models.json）"]
    AGENT["createAgentSession（read / edit / write / bash · 零权限弹窗）"]
    ECO["原生生态（mcp.json / skills / prompts / Pi Packages / 自动压缩）"]
  end

  UI --> BRIDGE --> PI
```

![Clado 空间画布与右下角 Pi 多角色坞](/images/vnext-canvas-light.png)

---

## 二、内置 4 阶段角色与设计→交付闭环

在 Clado 中，**画布用于人类思考与反复打磨设计，角色用于把定稿内容变成真实交付产物**：

| 角色 | 阶段 | 职责说明 |
| --- | --- | --- |
| **主架构师（`architect`）** | 设计阶段 | 扫描已有代码库、梳理模块边界、调用 `clado_*` 绘制并反复迭代画布，遇关键分歧调用 `ask_user` 弹香槟玻璃决策卡 |
| **开发落地（`developer`）** | 交付阶段 | 接收画布定稿卡片或整张画布的 `handoff` 交接，直接使用 Pi `read / edit / write / bash` 修改源码并运行校验 |
| **测试验证（`tester`）** | 验收阶段 | 对照画布契约补充单元测试与边界回归用例，运行测试并汇报通过情况 |
| **归档整理（`archivist`）** | 文档阶段 | 将定稿画布与代码变更沉淀为 README / ADR / 变更记录 |

同时支持在「设置 → 角色与模板」中自由创建、编辑与删除**自定义角色**（自定义阶段标签、职责说明、系统提示词与专属模型）。

### 设计→交付单向交接（Handoff）与 1 键快照回退
- **顶部选区交付条**：选中画布上 1 张或多张卡片后，顶部立即浮现液态玻璃操作条，点击「交给开发落地」或「生成并跑测试」自动打包选中卡片结构交接给目标角色执行；
- **右上角「交付产物」按钮**：将整张画布或当前选区交接给任意目标角色，并可补充交付说明；
- **轮次前画布快照回退**：每轮执行前自动记录当前画布快照，随时点击角色坞顶部的 `回退` 按钮即可 1 键恢复画布内容。

---

## 三、Pi 原生配置目录（零重复配置）

Clado 直接读写 Pi 1.x 标准配置目录，你在终端 `pi` 中配置的模型、MCP、Skills 与扩展包在 Clado 中立即可用，反之亦然：

| 路径 | 归属与用途 |
| --- | --- |
| **`~/.pi/agent/auth.json`** | 各模型供应商 API Key（前端设置页自动脱敏回显） |
| **`~/.pi/agent/models.json`** | 自定义 Base URL、兼容中转站与本地 Ollama 端点 |
| **`~/.pi/agent/settings.json`** | 默认供应商/模型与已安装的 Pi Packages |
| **`~/.pi/agent/mcp.json`** / `.pi/mcp.json` | Pi 1.x 原生 MCP 服务器清单 |
| **`~/.pi/agent/skills/`** / `.pi/skills/` | `SKILL.md` 技能目录 |
| **`~/.pi/agent/prompts/`** / `.pi/prompts/` | `/` 斜杠命令 Prompt 模板（输入框敲 `/` 自动补全） |
| **`<项目根目录>/AGENTS.md`** | 项目工程规范与持久记忆，自动注入每次 Pi 会话 |
| **`<项目>/.clado/sessions/`** | Pi 原生 JSONL 会话树与 Clado 画布快照索引 |

---

## 四、深入阅读

- [统一 5 页签设置中心指南 →](/ai/configuration-panel)
- [Pi 工具集与零弹窗执行策略 →](/ai/tools-and-permissions)
- [外部 Streamable HTTP MCP 协议 →](/ai/mcp-protocol)
