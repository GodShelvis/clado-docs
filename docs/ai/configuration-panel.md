# 16 目录工作台设置中心与自定义角色 Schema

Clado 提供对标现代 AI IDE 的 **5 大分组 · 16 目录工作台设置中心**（在大厅右上角、画布左上角胶囊或角色坞模型选择器均可一键直达），直连 **Pi 1.x 原生配置目录（`~/.pi/agent/` 与项目 `.pi/` / `.clado/`）**，支持全局（`User`）与项目（`Project`）双层作用域实时切换与关键词搜索跳转。

![Clado 设置中心](/images/vnext-settings.png)

---

## 一、五大分组 · 16 目录总览

| 分组 | 目录 | 对应的底层文件 / 机制 | 核心能力 |
| --- | --- | --- | --- |
| **工作台** | 常规配置、外观与个性化 | `settings.json` + 浏览器偏好 | 默认发送热键（默认 `Enter` 发送 / 可选 `Ctrl/⌘+Enter`）、界面主题与紧凑度、卡片呼吸余韵时长（`0/10/15/30/60s`）、画布可选组件 |
| **模型与智能体** | 供应商设置、模型与推理策略、智能体与角色 | `auth.json`、`models.json`、`clado-providers-state.json`、`clado-roles.json`、工作区/插件 `agents/` | 13+ 官方预设与任意兼容供应商增删/停用/恢复（即使存在环境变量如 `ANTHROPIC_API_KEY` 也可彻底停用或删除）；**模型级独立上下文窗口、最大输出、推理与视觉参数**；模型白名单、思考预算、自动压缩与重试策略 |
| **上下文与扩展** | 记忆与规则、技能管理、斜杠命令、生命周期钩子、权限与安全、MCP 服务、插件与本地市场 | `AGENTS.md`、`.clado/rules/*.md`、`skills/`、`prompts/`、`clado-guard-hooks`、`mcp.json`、`.mcp.json`、插件目录 | 严格区分「角色（人设）/ 命令（手动提示词注入）/ 技能（被动知识注入）/ MCP 与钩子」；统一聚合全局/项目/插件/扩展注册 MCP 并在主会话与所有分身会话中自动热加载；支持一键导入 Claude Code / Cursor / Codex MCP |
| **工作区与自动化** | 定时唤醒与订阅、归档与会话管理、项目与工作区管理 | `.clado/automations.json`、`.clado/sessions/` | 周期定时唤醒（`onlyIfActive` 零 Token 跳过）与 6 大类事件总线；会话导出 Markdown/JSON、快照回滚与清理；多工作区快捷切换 |
| **系统** | 原始配置与运行诊断 | `settings.json` / `models.json` / `mcp.json` | 原始 JSON 校验编辑、Pi 运行态诊断（Doctor）与实时 `/reload` |

---

## 二、自定义角色（Roles / Agents）发现路径与 Schema 规范

Clado 保持清晰的概念边界：
- **智能体 / 角色（Roles / Agents）**：与主架构师同级的独立系统人设；
- **斜杠命令（`/prompts`）**：手动触发的提示词模板（`prompts/*.md`，**不会**混入角色注册表）；
- **技能（Skills）**：按需被动加载的 `SKILL.md` 规范；
- **MCP 与钩子（Hooks）**：外部工具连接与生命周期拦截。

### 1. 自动发现位置与优先级（由低到高，同 `id` 后者覆写前者）

1. **内置角色**：`architect`（主架构师）、`engineer`（开发落地）、`qa`（测试验证）、`archivist`（归档整理）。
2. **已安装的 Clado 插件 / Pi 扩展包**：
   - `<包目录>/clado-role.json`、`roles.json`、`agents.json`
   - `<包目录>/roles/*.json` / `*.md`、`<包目录>/agents/*.json` / `*.md`
3. **当前工作区级注册（随项目 Git 共享）**：
   - `<workspace>/.clado/roles.json`、`<workspace>/.pi/roles.json`
   - `<workspace>/.clado/roles/*.{json,md}`、`<workspace>/.clado/agents/*.{json,md}`
   - `<workspace>/.pi/agents/*.{json,md}`、`<workspace>/.claude/agents/*.{json,md}`
4. **全局用户级注册**：
   - `~/.pi/agent/agents/*.{json,md}`
   - `~/.pi/agent/clado-roles.json`

> 传入未知 `roleId`（例如 `clado_session_open` 或新建会话）时，服务端将**严格报错并列出所有当前可用角色**，不再静默回退到 `architect`。

### 2. JSON Schema 字段说明

支持单个对象、数组，或 `{ "roles": [...] }` / `{ "agents": [...] }` 包装格式：

| 字段 | 类型 | 必填 | 上限 / 枚举 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | `string` | 否（留空自动 slug） | ≤ 48 字符 | 角色唯一标识（如 `security-auditor`） |
| `name` | `string` | **是** | ≤ 48 字符 | 显示名称 |
| `phase` | `string` | 否（默认 `自定义`） | ≤ 24 字符 | 研发阶段标签 |
| `tone` | `string` | 否（默认 `sky`） | `sky` \| `emerald` \| `violet` \| `amber` | 胶囊与卡片呼吸态主题色 |
| `description` | `string` | 否 | ≤ 400 字符 | 一句话职责简介 |
| `systemPrompt` | `string` | 否（别名 `prompt`） | **≤ 64,000 字符** | 角色系统提示词（平台工具上下文由 Clado 自动注入） |
| `model` | `string` | 否 | ≤ 120 字符 | 专属绑定模型（`provider/model`，留空跟随全局默认） |
| `thinkingLevel` | `string` | 否 | `off` \| `minimal` \| `low` \| `medium` \| `high` \| `xhigh` \| `max` | 专属思考强度 |
| `tools` | `string[]` | 否 | 工具名数组 | 工具白名单（非空时仅放行所列工具） |
| `disabledTools` | `string[]` | 否 | 工具名数组 | 工具黑名单（如 `["bash", "write", "edit"]`） |

### 3. Markdown + YAML Frontmatter 示例（`.clado/agents/security-auditor.md`）

```markdown
---
id: security-auditor
name: 安全审计专家
phase: 安全评审
tone: amber
description: 专注鉴权边界、注入漏洞与密钥泄露审计
model: anthropic/claude-sonnet-5-5
thinkingLevel: high
disabledTools: [write, edit]
---

你是安全审计专家，负责对代码与架构变更执行只读安全审查……
```
