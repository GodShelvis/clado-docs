# Agent 总览与模型接入

Clado 从最初「面向外部 AI 的可视化上下文底座」演进为完整的**空间化研发 Agent 平台（界面名：灵感 `clado.agent`）**。它不仅让画布成为人类的主观察面，也自带完整的 **4 段式缓存上下文引擎、平级分身协作群、读写分离规划、受控命令行执行与全开放调优面板**。

---

## 一、核心架构全景

```mermaid
flowchart TB
  subgraph UI["画布空间交互层（30% 晶透毛玻璃）"]
    BAR["常驻极简输入条 + 30s 呼吸分身胶囊群"]
    SINGLE["单人视角详情抽屉（点击分身按需展开）"]
    CFG["全开放配置与缓存透视面板"]
  end

  subgraph HARNESS["Clado 原生 Agent Harness（src/agent/）"]
    CTX["4 段式前缀缓存上下文组装器\n冰封头 -> 全局目录图 -> 只追加历史 -> 尾部画布增量"]
    LOOP["控制循环：Plan/Act 读写分离 · 运行中插话纠偏 · Checkpoint 回退"]
    PEERS["平级分身团队信箱（spawn_peer / message_peer · 默认留存 24h）"]
    GATE["三级安全权限门禁（只读免审 / 写入轻气泡确认 / 高危拦截）"]
  end

  subgraph BUS["Layer 1 统一插件与工具总线"]
    DOCS["内置文档与画布工具\nclado.docs / clado.canvas"]
    PROBE["只读代码探针与受控 Shell\nprobe_* / run_command"]
    EXT["外部插件与多实例对象\n便签 / 自定义组件 / ACP 执行器"]
  end

  UI --> HARNESS --> BUS
```

---

## 二、双协议原生流式引擎接入

灵感内置双协议流式适配器，无需额外部署中间网关即可直连主流大模型：

| 协议类型 | 适用厂商与接口 | 原生特性支持 |
| --- | --- | --- |
| **`anthropic`（Messages API）** | Anthropic Claude 官方及兼容网关（`/v1/messages`） | 原生支持 **最多 4 断点滚动 Prompt Caching（`cache_control`）**、`thinking_delta` 推理流与 `tool_use` 增量流式解析 |
| **`openai`（Chat Completions）** | OpenAI、DeepSeek、Kimi、Qwen、Ollama 等兼容接口（`/v1/chat/completions`） | 原生支持**自动块前缀缓存（Prefix KV Cache）**、`reasoning_content` 思考流与并行 `tool_calls` 聚合 |

### 全局配置文件（`~/.clado/inspiration.json`）

```json
{
  "engine": "builtin",
  "provider": "anthropic",
  "baseUrl": "https://api.anthropic.com/v1",
  "model": "claude-sonnet-4-20250514",
  "apiKey": "sk-ant-...",
  "context": {
    "canvasInjection": "smart",
    "reanchorDriftRatio": 0.4,
    "workspaceMap": true,
    "persistentMemory": true,
    "timeInjection": "date-only",
    "compactionThreshold": 0.75,
    "keepRecentTurns": 6
  },
  "peers": {
    "retentionHours": 24,
    "maxConcurrentPeers": 5,
    "maxPeerHopsWithoutHuman": 8
  },
  "permissions": {
    "shellPolicy": "tiered"
  },
  "executors": [
    { "id": "zcode", "name": "ZCode", "command": "zcode", "args": ["--acp"] }
  ]
}
```

> [!TIP] 开箱即用默认策略 + 面板随时调优
> 上述所有上下文开关、压缩提示词、人设模板与分身留存参数均提供经过验证的默认值，并可在画布内的 **[配置与调试面板](/ai/configuration-panel)** 中直接可视化修改与实时预览缓存命中率。

---

## 三、工作区状态目录结构（`.clado/`）

为了保持项目根目录纯净且天然适配 Git 协作，Agent 产生的所有状态与记忆统一收纳在子工作区 `.clado/` 目录下：

| 路径 | 是否建议提交 Git | 用途说明 |
| --- | :---: | --- |
| **`.clado/memory.md`** | ✅ 推荐 | 工作区持久记忆与架构约定（同时自动兼容只读加载根目录 `AGENTS.md` / `CLAUDE.md`） |
| **`.clado/rules/*.md`** | ✅ 推荐 | 模块化项目规范与领域约束，自动进入第 1 段冰封静态缓存头 |
| **`.clado/templates/`** | ✅ 推荐 | 工作区专属画布与测试用例模板 |
| **`.clado/objects/`** | 按需 | 多实例画布插件对象数据（如便签实例 `#note-1`） |
| **`.clado/sessions/`** | ❌ 忽略 | 单人及各平级分身的持久化对话记录、挂起态与 `24h` 待命状态 |
| **`.clado/checkpoints/`** | ❌ 忽略 | 每轮文件/画布写入前的轻量回退快照锚点 |

---

## 四、章节导览

1. **[工作模式、读写分离与运行纠偏](/ai/modes-and-workflow)**：`Plan / Act` 硬隔离、随时插话纠偏（Steering）与一键检查点回退；
2. **[记忆体系、画布感知与缓存分段](/ai/memory-and-context)**：4 段式防破缓存架构、多文件轻量地图与「首轮基线 + 尾部增量」实时画布注入；
3. **[平级分身团队与子代理](/ai/peer-agents)**：`30 秒` 活跃缩放呼吸群、收起只露名字、点开单人视角、`1 天` 默认留存与同伴实时信箱；
4. **[工具总线、命令行与安全权限](/ai/tools-and-permissions)**：统一插件工具调用、受控终端命令与三级轻气泡审批；
5. **[配置与调试面板指南](/ai/configuration-panel)**：人设、压缩提示词、时间/画布开关自定义与缓存透视镜；
6. **[实时现场感与人机拍板](/ai/live-collaboration)** & **[外部接入：MCP 协议与 ACP](/ai/mcp-protocol)**。
