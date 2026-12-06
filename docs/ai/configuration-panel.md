# 全屏 8 分组工作台设置中心（2+1 分层）、插件槽位与角色 Schema

Clado 提供**全屏 8 大分组工作台设置中心**（在首页右上角、左上角工作区下拉菜单或群聊模型选择器均可直达），直连 **Pi 1.x 原生配置目录（`~/.pi/agent/` 与主项目 `.pi/` / `.clado/`）**。遵循 **2+1 配置模型**：设置中心仅持久化「全局」与「主项目」两级配置（子工作区自动继承主项目角色、群套组与预设开关），子工作区与单群调整留在画布左上角菜单和群聊内运行态完成。全部表单采用纯白输入框与自定义玻璃下拉菜单（`.clado-cselect`）。

![Clado 设置中心](/images/vnext-settings.png)

---

## 一、8 大分组总览

| 分组 | 包含子项 | 核心能力 |
| --- | --- | --- |
| **1. 常规与外观** | 常规配置、外观与个性化 | 发送快捷键（默认 `Enter` 发送 / 可切 `Ctrl+Enter`）、Shell/代理/Codemode、明暗主题、卡片呼吸余韵时长（`0/10/15/30/60s`）、思考块默认态、字体与密度、重置对话框尺寸 |
| **2. 模型与供应商** | 供应商与模型、推理与压缩策略 | 供应商 → 模型列表 → 单模型参数纯白行内展开；**一键拉取远端模型列表**（OpenAI `/models`、Anthropic `/v1/models`、Gemini `/models`、Ollama `/api/tags`）并可检索勾选导入；环境变量供应商自由停用/删除/恢复；单模型上下文窗口/最大输出/推理/视觉参数；**二级视觉能力模型（`secondaryModels.vision`）**在主模型不支持视觉时自动代解析图片 |
| **3. 角色与记忆** | 角色人设、工作流与群套组、官方预设开关、记忆与规则 | 内置与自定义角色 CRUD；**工作流与群套组（Team Bundles）** CRUD（全局/主项目编排成员、默认 `main`、每成员模型/指令/禁用工具覆写与弱控/强控权限模式）；**官方预设开关**（总开关 + 按项开关官方角色/工作流/模板）；全局与项目 `AGENTS.md`、`.clado/rules/*.md` 与平台上下文 |
| **4. 命令与技能** | 斜杠命令、技能管理 | 自定义 `/prompts/*.md` 与 `SKILL.md` 管理，支持全局与主项目两级作用域 |
| **5. MCP 与连接器** | 服务清单、原始 `mcp.json`、外部扫描导入 | 聚合全局/项目/插件/扩展 MCP 服务与实时 `mcp__*` 工具芯片，支持 `direct`/`codemode`/`deferred` 暴露模式、导入 Claude Code/Cursor/Codex 与 `/reload` 热重载 |
| **6. 扩展与画布组件** | 本地市场、Clado 插件、Pi 包、插件参数与槽位 | 本地目录实时扫盘与按项安装卸载、插件注入 `env`/`params`、基于 `configuration.schema` 的类型化插件配置槽位表单与画布组件开关 |
| **7. 权限、钩子与自动化** | 权限与安全、生命周期 Hooks、定时与事件自动化 | 四档执行模式与 `Allow`/`Ask`/`Deny` 规则；Pi 原生 `PreToolUse`/`PostToolUse` 等 Hooks 规则与试跑；周期定时唤醒（`onlyIfActive`）与 6 大类系统事件订阅 |
| **8. 项目、归档与诊断** | 工作区画布、话题群与会话归档、原始配置与 Doctor | 画布文档增删改、**话题群按群归档/导出（MD/JSON）**、成员会话与画布快照回滚、5 类原始 JSON 编辑器与 Pi 运行态诊断 |

### 插件类型化配置槽位关键字（JSON Schema）

插件在 `clado-plugin.json` 的 `configuration.schema` 中声明以下扩展关键字时，设置中心自动渲染强类型表单：
`x-widget`（`text` / `password` / `textarea` / `select` / `number` / `toggle`）、`x-secret`、`enumLabels`、`placeholder`、`unit`、`order`、`group`、`x-clado`。

---

## 二、自定义角色（Roles / Agents）发现路径与 Schema 规范

Clado 严格区分四类对象：
- **智能体 / 角色（Roles / Agents）**：与主架构师同级的独立系统人设；
- **斜杠命令（`/prompts`）**：手动触发的提示词模板（`prompts/*.md`，**不会**混入角色注册表）；
- **技能（Skills）**：按需被动加载的 `SKILL.md` 规范；
- **MCP 与钩子（Hooks）**：外部工具连接与生命周期拦截。

### 1. 自动发现位置与优先级（由低到高，同 `id` 后者覆写前者）

1. **内置角色**：`architect`（主架构师）、`developer`（开发落地）、`tester`（测试验证）、`archivist`（归档整理）。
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
| `templates` | `string[]` | 否 | 模板 ID 数组 | 该角色常用画布模板（自动注入每轮上下文） |
| `preferredSkills` | `string[]` | 否 | 技能名数组 | 该角色偏好技能（自动注入每轮上下文） |
| `preferredPlugins` | `string[]` | 否 | 插件 ID 数组 | 该角色偏好插件列表 |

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
