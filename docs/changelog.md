# 版本更新日志

## 0.6.0-beta.19 · 紧急修复双卡连线画布崩溃与空间 `ui-state` 目录分裂、全量插件贡献点接通与安装热更新、面板内联脚本 CSP 及 5 项体验修复

- **P0 修复 · 双卡+连线画布渲染崩溃与 `library-canvas.js` 守卫**：修复 `drawWires()` 在首次 `build()` 时提前读取尚未初始化的 `canvasRecords` 导致白屏卡在「加载画布…」的严重回归，并在真实无头 Chrome E2E 中新增双卡连线画布渲染回归检查。
- **P0 修复 · 面板 RPC 与状态通道 `withWs is not defined`**：修复 `library.js` 4 处 `withWs(...)` 误写为 `withWorkspace(...)`，恢复工作台面板 RPC 通道与画布状态读写/水合。
- **P0 修复 · 空间内 `/library/ui-state` 读写路径分裂**：改为优先使用 `target.ctx?.state`，使 HTTP `/library/ui-state` 与 Agent `clado_ui_state` 工具统一持久化在 `.cladospace/ui-state/`。
- **插件生态全贡献点打通 + 面板内联脚本 CSP + 安装即热加载**：完整接通 `contributes.mcp` / `contributes.personas` / `contributes.panels` / `contributes.mounts` / `contributes.workflows` 与插件 `templates/`、`skills/`、`prompts/`/`commands/`，支持全局与工作区插件自动继承至全部空间；插件资产 CSP `script-src` 开放 `'unsafe-inline'`；安装/卸载插件时自动广播 SSE `plugins.updated`，工作台无需刷新页面即刻热加载面板标签。
- **稳定性与高频体验修复**：新增 `unhandledRejection` / `uncaughtException` 进程兜底；符号解析深度放宽至 14 层并完整支持 `File.java:42` 行号直达；修复大厅搜索框打断中文输入法拼音的问题；修复关闭全部官方预设团队后被硬编码 fallback 覆盖的问题。

## 0.6.0-beta.18 · 卡片插槽 v2 与持久化画布总线、工作台面板插槽 v2、卡内实时流式打字、4 分组设置中心与模板库、专家可携带私有成长经验、AI 按工作流生成团队及 5 项体验修复

- **卡片插槽 v2 与持久化画布总线（`window.clado` / `window.host` + `clado_ui_state`）**：
  - 卡片内 ` ```ui ` 沙盒内置 `window.clado`（别名 `window.host`）SDK：支持 `state.get/set/patch/on` 持久化共享状态（落盘 `.cladospace/ui-state/<file>.json`，刷新不丢失，离线 HTML 自动优雅降级）、`emit/on` 跨卡广播、`context`/`onContext`、`setHeight(px)`（80–2400px 自适应撑高）、`focusCard(path)`、`pulseEdge(from, to)` 连线脉冲高亮、`openCode(ref)` 直达工作台源码与 `askExpert(msg)` 联动群聊；
  - 新增 ` ```ui { chrome: false } ` 无顶栏嵌卡模式与明暗主题热同步（切主题不重载 iframe 状态）；新增 `clado_ui_state` Agent 工具与 `/library/ui-state` HTTP/SSE 接口实现 AI 与画布组件双向实时联动。
- **工作台面板插槽 v2（`contributes.panels` + `clado_panel_open`）**：
  - 插件可在 `clado-plugin.json` 声明 `contributes.panels` 在工作台标签栏注册全尺寸 `iframe` 或自定义 DOM 面板，开放同源 CSP `connect-src` 并提供 `window.CladoPanelSlots.channel` / `clado-panel:rpc` 通道直连后端 HTTP、`/mcp`、Canvas Bus 与群聊 Agent；
  - 新增 `clado_panel_open` Agent 工具支持 AI 主动打开工作台并定位至指定面板；默认工作台尺寸放宽至 `680×660`，并通过 `setPointerCapture` 与拖拽期间禁用 iframe 指针拦截彻底修复拖曳缩放卡死问题。
- **卡内实时逐字流式编辑预览**：实时解析 `toolcall_delta` 增量参数（55ms 节拍），覆盖 `clado_create`/`clado_update`/`clado_nodes`/`clado_documents`，编辑已有卡片时直接在画布目标卡片内逐字流式展示并带光标呼吸效果。
- **4 分组设置中心、模板库 CRUD 与专家可携带成长体系**：
  - 左侧导航重排为 **工作区与系统（常规与外观 → 工作区与空间）→ 模型底座（供应商与模型）→ 团队与专家（团队库与预设 → 专家库与规范）→ 能力组件（模板库 → 技能与命令 → MCP 服务 → 插件与市场 → 钩子与权限）**；
  - 新增完整 **模板库** 可视化增删改（覆盖 `defaultView`/`growthStyle`/`headingRoles`/`recommendedBlocks`/`hard_constraints`/`soft_constraints`/`starter`），专家支持绑定优先与禁用模板；
  - 新增默认关闭的 **专家成长与私有经验（Opt-in）**：专家私有经验仅归其个人所有并随专家跨团队、跨项目携带（工作区专家可一键「升为全局」带走全部经验），核心 `systemPrompt` 永久冻结不覆写；支持轻量模型增量复盘、带证据摘录的 Diff 提案审批、一键抽离通用流程为共享技能 Skill、手动录入与一键版本回滚。
- **首次使用模型引导与领域无关的「AI 按工作流生成团队」**：未配置模型时首页清晰引导「第一步：先配置模型」；新建空间弹窗新增「AI 按工作流生成团队」，用自然语言描述任意行业/生活/研发工作流即可生成 2–4 位专家与主控专家并支持在线微调后一键保存选用。
- **5 项高频体验与视觉细节修复**：统一 macOS/Windows 跨平台系统与等宽字体栈（补齐 `Segoe UI` / `Microsoft YaHei UI` / `Cascadia Mono` / `Consolas`）；修复聊天用户气泡 `.clado-user-wrap` 缺失导致左右跳动并精修浅/深色气泡配色；去除群聊上方实时活动条灰色背景实现真正纯透明；修复 AI 流式输出时向上滑动阅读被强制拉回底部的问题。

## 0.6.0-beta.17 · 统一领域语言（工作区 / 空间 / 团队 / 专家 / 群组）、三层目录物理隔离（`~/.clado/agent` · `.clado` · `.cladospace`）、5 层设置中心与专家能力装配、Windows 选目录修复及消除重复选团队

- **统一核心领域模型与术语**：全站交互、设置中心与文档统一为 **工作区（Workspace）→ 空间（Space）→ 团队（Team）→ 专家（Expert）→ 群组（Group）**；新建空间弹窗内置 **「+ 新建团队」** 与 **「+ 新建专家」** 引导，可直接复用已有团队或就地新建专家（编写提示词与分工）并组成新团队写入工作区库。
- **三层目录物理隔离（零冲突 `.pi`、工作区与空间永不混淆）**：全局目录迁至 `~/.clado/agent/`（首次启动自动只读拷贝迁移旧 `~/.pi/agent/`，绝不写入外部 `.pi`）；工作区配置统一写入 `<workspace>/.clado/`；空间使用独立的 `<space>/.cladospace/`（仅存 `space.json`、`doc/`、`sessions/`），对空间目录直接运行 `clado start <space-dir>` 会自动识别并挂载父工作区直达对应空间，同时兼容历史 `.clado/workspace.json` 子工作区。
- **修复 Windows 文件夹选择弹窗无法弹出 & 消除新建空间后重复选团队**：移除 Windows PowerShell 5.1 / .NET 4.8 不兼容的 `UseDescriptionForTitle` 并补齐 UTF-8 编码与前置窗口激活；新建空间选定团队后后端直接初始化 `room_main`、前端同步 `teamId`，进入空间不再二次弹出选团队界面。
- **5 层设置中心与专家全维能力装配**：左侧导航按 **模型底座 → 能力组件 → 专家 → 团队 → 工作区与系统** 5 层重排；专家编辑器支持按需裁剪工具、技能、命令、MCP 服务、插件（默认继承全部全局与工作区能力）及配置专家专属生命周期钩子，并全链路接入 Pi 运行时。

## 0.6.0-beta.16 · 修复首页报错与设置无响应、跨平台子工作区校验、系统原生文件夹弹窗、空目录进首页及真 Chrome 端到端测试

- **修复致命启动报错 `escapeHtml is not defined`**：修正工作台渲染中误写的 `escapeHtml` 为 `escHtml`，彻底修复 `beta.15` 中导致首页「设置」按钮无响应、聊天框与工作台未挂载的启动崩溃。
- **修复「子工作区必须位于当前父项目目录内」误报**：新增跨平台 `canonicalizeDir` + `relativeInsideDir`，完整兼容 Windows 反斜杠 `\`、盘符大小写、macOS 符号链接与绝对子路径，并将嵌套深度放宽至 8 层。
- **新建子工作区改用系统原生文件夹弹窗**：精简弹窗为「路径框 + 选择文件夹…」，直接唤起 macOS Finder / Windows Explorer / Linux 系统原生文件夹弹窗（默认定位主项目根目录并支持弹窗内直接新建文件夹）。
- **修复打开空目录未进首页**：`clado start <任意目录>` 与切入空工作区时自动启用 `hubMode` 并同步展示 `#clado-lobby` 首页；同步新增真实无头 Chrome CDP 端到端测试保障 0 浏览器异常。

## 0.6.0-beta.15 · 左侧悬浮「工作台」与插件插槽协议、群聊三层信息分级、无固定人设临时子代理与 12 项群聊/工具阻塞修复

- **左侧悬浮「工作台（Workbench）」与标准化插件插槽协议（`window.CladoPanelSlots`）**：左下角画布目录右侧新增克制触发胶囊（保持左边缘 100% 留白）；工作台永不自动弹出、点击画布空白不关闭、收起隐藏不销毁内部 DOM，支持自由拖动与拉宽（右边界自动贴合右侧聊天框左侧）；首期内置 **文件树（`files`，父目录懒加载展开 + 带行号纯文本阅读）**、**文件改动（`diff`）** 与 **执行检查器（`inspector`，子代理列表/停止与工具参数返回详情）** 三个标准插槽，后续可无缝抽成插件外接。
- **群聊三层信息分级与顶部单成员待办/子代理条**：「全部」视角 100% 纯粹对话（隐藏全部思考过程、工具调用与子代理明细）；「单成员筛选」视角展示默认折叠的思考过程与单行可点击调用目录（告别窄框内日志刷屏），点击按类型智能路由至工作台「文件改动 / 文件树 / 执行检查器」或画布卡片；仅当该成员存在未完成任务或运行中子代理时在顶部显示 1 行默认收起条。
- **无固定提示词临时子代理（`clado_subagent`）与轻量任务追踪（`clado_tasks`）**：主代理可按需选择 `sync`/`async` 与 `fresh`/`inherit` 派发原子任务，默认继承父模型且权限不越级；子代理不入群成员栏、内存态跑完即释放并**严格限制 1 层嵌套深度**；异步子代理完成后自动在父成员下轮对话注入结构化完成回执。
- **群聊总线、跨会话工具与 12 项阻塞 Bug 全面修复**：群成员会话自动同步至 Session API；`clado_session_open` 与 `clado_session_send` 全面接入当前 Room 总线（修复热会话 `turnHooksRef` 缓存），AI 拉人自动进本群、派活全程实时广播 `room.delta` / `room.tool` / `room.ask_user` / `room.message`；`overlayLiveSession` 以 `liveRuns` 为准彻底消除长达 5 分钟的状态滞后；支持 `**@成员**` 提及、精确单成员筛选与直达路由、修复「+ 成员」点空白不关；修复子工作区编辑父仓库文件双区广播与左下角玻璃轻胶囊；`clado_links connect` 保留可读中文链接；`clado_nodes` 兼容别名并直指缺失必填字段；`ask_user` 新增可配置超时 `askUserTimeoutSec`（默认 300 秒 / 5 分钟，设置中心可调）。

## 0.6.0-beta.14 · 群聊提问与独立模型修复、全局磨砂玻璃模糊、视觉中心对焦、脑图图片/SVG 防重叠与右键删卡/便签

- **群聊交互与多成员协作修复**：修复 `room_ask_user` 事件被 `...ev` 覆盖导致 AI 提问选项卡不显示及非主控成员卡住的问题；修复右键成员「临时改名 / 微调本群人设」点击冒泡无反应；思考过程与工具调用默认全部折叠并自动剥离内联 `<think>` 标签；底部模型弹窗顶部新增本群成员切换条，独立设置单成员模型不连带影响其他成员；成员运行态改为小圆点呼吸且不破坏筛选栏 DOM，点选「全部」永远生效；移除顶栏「回退」按钮与输入框上方当前画布名标签，收起态聊天框支持左侧拖曳调宽。
- **全局毛玻璃模糊、视觉中心对焦与防重叠**：将聊天抽屉/输入栏/成员微调弹窗的 `backdrop-filter` 拆至 `::before` 伪元素彻底解决嵌套弹窗无模糊、文字重叠问题；对焦改为纵向正中心 + 扣除右侧展开聊天框宽度的左侧视觉正中心；脑图与卡片模式自动补齐 SVG `aspect-ratio` 并监听图片 `load` / `ResizeObserver` 就地重排防重叠；文档模式拓宽至响应式 `min(1440px, 84vw)`。
- **便签修复、右键删卡/便签、左下角精简与 `.md` 统一**：修复 AI 贴便签正文丢失变成「记录一条设计备忘…」的问题；开放脑图模式右键菜单并支持右键删除便签与卡片（`POST /library/delete-node`）；左下角画布按钮收起态改为「当前文件名 | N 份画布」（移除主工作区名）；新建画布统一输出 `.md` 后缀（兼容旧 `.mdc`）；编辑代码文件不再自动弹出右侧 Diff 抽屉。

## 0.6.0-beta.13 · 修复主工作区目录劫持、通透玻璃蓝字视觉与「新建子工作区」文件夹选择弹窗

- **修复 `clado start` 跳转到 `~/.clado/hub-staging`**：移除旧版 `hub-staging` 兜底逻辑，在任意目录运行 `clado start` 直接将当前目录作为主工作区；`hubMode` 仅在根路径且主工作区暂无画布时生效，进入子工作区（`?workspace=...`）不再弹回首页。
- **清透玻璃 + 蓝字视觉（白天 / 黑夜双主题）**：修正 `--clado-ui-prism-*` 令牌，移除偏灰底色，改为高通透浅玻璃底 + 清晰蓝字与细边（浅色 `#1d4ed8` / 深色 `#93c5fd`），并为主按钮与自定义下拉菜单补齐磨砂玻璃效果。
- **「新建子工作区」升级为独立玻璃弹窗**：移除内联横条表单，修复 `clado:meta-updated` 刷新首页导致表单自动消失的问题；弹窗提供「1. 选择或新建文件夹」（浏览当前主项目内已有子文件夹、单选/钻取或输入新目录名）与「2. 选择起点工作流（群套组）」（清晰标注的 2 列工作流卡片）。

## 0.6.0-beta.12 · 群内多成员模型与上下文联动、供应商模型自动拉取、二级视觉模型、群套组与官方预设开关、全屏设置与 macOS 交互精修

- **多成员模型与上下文联动（精准按成员归因）**：修复群聊 `usage` 事件覆写主控会话的问题，按 `memberId`/`sessionId` 独立归因；点击成员筛选胶囊同步切换底部模型按钮与上下文余量至该成员（点选模型即设为本群临时模型）；点击上下文仪表盘展开全群成员模型、Token 占用条与逐成员「压缩」按钮；成员右键编辑器新增「本群临时模型」自定义下拉；修复 macOS 折叠群聊顶栏原生方框按钮与拖曳边缘冲突，附件按钮改为文件图标。
- **2+1 配置分层与 4 项核心能力**：设置中心收敛为「全局 / 主项目」两级持久化作用域（子工作区自动继承主项目角色、群套组与预设开关），单工作区与单群调整留在左上角菜单与群聊内运行态完成；新增**供应商 `/models` 自动拉取与勾选导入**（支持 OpenAI / Anthropic / Gemini / Ollama）；新增**二级视觉能力模型（`secondaryModels.vision`）**，主模型不支持视觉时自动代解析图片并输出可折叠 `secondary_vision` 追踪；新增**工作流与群套组（Team Bundles）** CRUD（成员模型/指令/禁用工具覆写与弱控/强控权限模式）；新增**官方预设总开关与逐项开关**（角色 4 / 工作流 4 / 模板 8）。
- **首页、空画布、左上角下拉、目录与全屏设置精修**：首页仅展示当前项目真实 `.clado` 子工作区卡片与「+ 新建子工作区」；空画布工作区仅展示工作流卡片并在选择前隐藏右下角聊天框；左上角胶囊改为左 Logo 返回首页、右 `[工作区名 ▾]` 展开运行态下拉菜单（深浅色切换、模型状态、打开设置、返回首页）；左下角目录移除「切换项目」与子工作区列表；设置中心升级为全屏布局、输入框默认纯白底色、自定义玻璃下拉（`.clado-cselect`）全面替换 macOS 原生 `<select>`，主保存按钮色阶更冷淡克制。

## 0.6.0-beta.11 · 多话题群聊与 Room Event Bus、子工作区与工作流、8 分组设置中心、统一品牌与 PWA 独立窗口

- **多话题群聊与 Room Event Bus**：工作区内置主群 `room_main` 并支持新建多个话题群，统一**按群归档/恢复**与导出 MD/JSON；每群唯一 `main` 主控成员（未 `@` 时默认承接），每成员独立标识色圆点与彩色名字（无字母头像），用户消息采用极简中性灰气泡与柔和圆形 `↑` 发送按钮。
- **纯 `@` 成员 / `#` 引用 / `/` 命令分离与群成员管理**：三类触发器均支持 `↑↓` / `Enter` / `Tab` / `Esc` 键盘导航（`@所有人`、首次 `@` 自动拉入预设人设、`+ 成员` 手动克隆同人设多实例）；右键成员名或成员栏支持 `@ TA`、本群临时改名与临时人设微调（不改全局）、设为 `main`、只看 TA 与移出本群。
- **非空引用回复、活动条、运行中插话与 40 条内存窗口**：支持文本/图片/卡片/文件/链接/工具调用的非空摘要引用与点击跳转闪烁；输入框上方细条实时显示运行中成员与单成员停止；运行中 `@` 自动 `steer` 插话，Agent 群内 `@` 接力（跳数上限 2）；前端保留最近 40 条并支持上滑懒加载与自动卸载；Room Event Bus 区分 `room_public` 与 `internal_trace`，预留外部渠道字段与跨群 MCP 读取。
- **子工作区创建、工作流引导包、8 套模板与 Seed-First**：支持在已打开的父项目中直接新建子工作区（画布与群聊存子目录 `.clado/`，源码读写指向父项目根目录）；内置 4 套工作流引导包与插件 `contributes.workflows`/`contributes.templates`；新增 `api-design.mdc`（共 8 套内置模板），全部补齐 `defaultView`/`growthStyle`/`headingRoles`；平台注入上下文升级为 Seed-First 渐进生长，完整参考手册 `docs/agent-reference.md` 覆盖全部节点与细节。
- **设置中心 v3（8 大分组）与类型化插件配置槽位**：16 目录整合为 8 分组（兼容全部旧 Tab 跳转），供应商 → 模型列表 → 单模型参数改为纯白 2px 引导线行内展开；Ajv 注册 `x-widget` / `x-secret` / `enumLabels` / `placeholder` / `unit` / `order` / `group` / `x-clado` 渲染强类型插件配置表单。
- **统一品牌视觉、脑图树线与 PWA 独立窗口**：统一全站 Clado 图标与克制玻璃令牌，加深暗色卡片顶条与连线蓝度；脑图视图仅绘制父子层级树线；新增 `/manifest.webmanifest`、`/clado-icon.svg` 与 `/sw.js` 支持 Edge / Chrome 安装为独立窗口应用。

## 0.6.0-beta.10 · 工作区/插件级角色注册与严格校验、全量 MCP 清单与分身加载、模型级上下文窗口、供应商自由停用删除与字体升级

- **工作区与插件/Pi 包级角色自动发现 & 完整 Schema 文档**：自动发现已安装 Clado 插件/Pi 包（`agents/*.{md,json}`、`roles/*.{md,json}`、`clado-role.json`、`roles.json`）及工作区（`.clado/roles/`、`.clado/agents/`、`.pi/agents/`、`.claude/agents/`）的角色定义，严格与手动 `/prompts` 斜杠命令和被动 `SKILL.md` 分离；`systemPrompt` 上限从 6,000 提升至 **64,000 字符**，并补齐完整 JSON / Markdown YAML Frontmatter Schema 文档。
- **未知 `roleId` 严格报错**：`resolveRole`、新建会话、`clado_session_open` 与 `clado_session_send` 遇到未知 `roleId` 直接报错并列出全部可用角色，不再静默回退到 `architect`。
- **主会话与分身会话统一加载插件/项目 MCP + 完整 MCP 服务清单**：统一合并插件自带 MCP、工作区 `.mcp.json`、Pi 扩展动态注册（`runtime.mcpServers`）、全局 `mcp.json` 与项目 `.pi/mcp.json`，在主会话与所有分身会话一致挂载；设置中心「MCP 服务清单」完整展示所有来源、已挂载 `mcp__*` 工具芯片并支持配置覆写与启停。
- **修复 `Anthropic` 等环境变量供应商无法停用/删除 + 模型级上下文窗口**：新增 `~/.pi/agent/clado-providers-state.json` 支持任意预设/自定义供应商停用、删除与恢复，并显示凭据来源（如 `环境变量 ANTHROPIC_API_KEY`）；上下文窗口、最大输出、推理与视觉参数全面升级为**模型级别独立配置**。
- **设置中心与编辑器字体升级**：引入 `--clado-font-sans` 与 `--clado-font-mono`（`JetBrains Mono` / `Fira Code` / `Cascadia Code` / `SF Mono` / `Menlo` / `Consolas`）全面优化编辑器可读性。

## 0.6.0-beta.9 · 全新 16 目录架构设置中心、Pi 原生 Hooks 与权限安全引擎、Enter 默认发送及模型显示修复

- **全新 5 大分组 · 16 个独立目录设置中心**：对标 ZCode / Claude Code / Codex / Zed，重构并模块化拆分至 `plugins/agent/settings.js`，提供左侧分组目录导航 + 实时搜索跳转 + 全局（`User`）/ 项目（`Project`）双层作用域切换，覆盖**常规配置、外观与个性化、供应商设置（13+ 官方预设 + 任意自定义兼容供应商 + 连通性探测）、模型与推理策略（模型白名单、按模型思考强度与压缩覆写、思考预算、重试与分支摘要）、智能体与角色（独立模型/思考/工具白黑名单）、记忆与规则（全局/项目 `AGENTS.md` + `.clado/rules/*.md`）、技能管理、斜杠命令、生命周期钩子、权限与安全、MCP 服务（支持一键导入 Claude Code/Cursor/Codex）、插件与本地市场、定时唤醒与订阅、归档与会话管理（导出 MD/JSON、快照回滚、批量清理）、项目与工作区管理、原始配置与运行诊断（Doctor）**。
- **Pi 1.x 原生 Hooks 与权限安全引擎**：内置 `clado-guard-hooks` 扩展直连 Pi `tool_call` / `tool_result` / `input` / `before_agent_start` / `agent_end` / `session_*` 生命周期，支持 `PreToolUse` 退出码 `2` 或 JSON 阻断、Webhook/Prompt 注入与一键试跑，以及 `full-access` / `workspace-write` / `ask-before-write` / `read-only` 四档权限模式、细粒度 `Allow`/`Ask`/`Deny` 规则与 `shellEnvExclude` 密钥过滤。
- **默认发送热键恢复为 `Enter`**：默认 `Enter` 发送、`Shift+Enter` 换行，`Ctrl/⌘+Enter` 作为可切换备选保留。
- **修复 `beta.8` 模型显示与保存报错**：修复 `localStreamSessionId` 漏声明导致的 `ReferenceError`、补齐 `saveProviderConfig` 异步 `flush()` 并放开模型快切下拉上限至 50 项。

## 0.6.0-beta.8 · Pi 原生 MCP 加载与 `/reload` 热重载、独立 MCP 配置页、本地目录实时插件市场与跨会话实时流式输出

- **Pi 1.x 原生 MCP 加载、Warm Session 池与 `session.reload()` 热重载**：完整挂载 Pi 内置 `mcp` / `codemode` / `tool-search` 扩展并调用 `session.bindExtensions()`，让 `mcp.json` 与外部 Pi 扩展真正注册进主会话与子代理工具列表；支持配置变更后自动触发 Pi 原生 `session.reload()` 热重载；原生拦截 `/reload`（返回实时已连接 `mcp__*` 工具清单）并透传所有 `/` 扩展与技能命令。
- **独立「MCP 服务」配置页与插件参数注入**：设置中心新增独立「MCP 服务」页签，支持 Stdio / HTTP 可视化表单（`command`/`args`/`cwd`/`env`/`url`/`headers`/`timeout`/`exposure`）、`mcp.json` 原文编辑、已连接工具状态与一键热重载；同步支持 Clado 插件 `configuration.schema` 动态配置与任意插件/Pi 扩展的 `env`/`params` 参数注入。
- **本地目录插件市场与实时扫描**：新增 `/library/plugin-sources` 与「本地目录与插件市场」页签，支持通过路径输入或本机目录浏览器注册任意本地目录，实时无缓存扫描 Clado 插件、自定义角色、Skill、Prompt 命令与 Pi 扩展包，并按需自由选择安装、重新同步或卸载。
- **跨人设 / 后台会话实时流式输出**：新增 `agent.stream` SSE 增量事件流与 `overlayLiveSessions` 进行中快照叠加，跨会话互发或后台触发唤醒时可实时逐句渲染思考、工具与正文，并支持直接插话与停止。

## 0.6.0-beta.7 · 撤回平台内置「记忆记录专员」预设，保持自动化引擎中立

- 彻底移除平台内置的「记忆记录专员」硬编码预设（`MEMORY_SCRIBE_PRESET` / `auto_memory_scribe` / 设置中心一键按钮）；平台仅提供完全中立的周期定时唤醒与 6 大类系统事件订阅底层原语，具体记忆工作流交由用户自定义或后续独立记忆插件实现。

## 0.6.0-beta.6 · 多会话协同与进展熔断、统一事件总线与定时引擎、卡片级并发自动 Rebase、MCP 同源对等与长对话分页卸载

- **智能单画布卡片占用态生命周期**：回合内按卡片累计本次操作过的所有卡片并按真实动作展示运行态（`正在新建`/`正在编辑`/`正在删除`/`正在连线`）；回合结束或手动停止后转为过去式余韵（`刚刚编辑了` 等），仅当用户在**当前画布**发生交互后才启动默认 **30 秒**倒计时（可配 `0/10/15/30/60s`），未操作兜底 **30 分钟**自动清空，彻底移除冗余 `×` 按钮。
- **输入框完整 `/` 斜杠命令与 `@` 引用补全**：新增本地快捷命令（`/new`、`/compact`、`/model`、`/rollback`、`/settings`）、内置场景 Prompt（`/arch`、`/review`、`/test`、`/diff`、`/svg`、`/ui`）、自定义 Pi Prompt 参数插值、`/skill:<name>` 以及 `@` 实时检索画布卡片/文档/源码文件/角色。
- **自动压缩阈值修复 & 超长对话分片存储与内存卸载**：修复上下文仪表盘回退累计 tokens 与 `keepRecentTokens` 过大导致跳过压缩的问题，补充回合后兜底 `session.compact()`；每会话消息独立存储于 `.clado/sessions/<id>.messages.json`（取消 80 条截断上限），前端初始仅加载最近 30 条，上滑自动分页加载更早记录，滚回底部超过 60 条自动卸载最旧 DOM 回收到 40 条。
- **服务端卡片级并发写入自动 Rebase 与幂等防重**：多会话或外部 MCP 并发编辑同一文档的**不同卡片**时自动无感 Rebase（返回 `rebased: true`），同卡冲突仍严格返回 `409`；所有写工具新增可选 `idempotencyKey`（5 分钟防重缓存）。
- **外部 `/mcp` 同源对等、统一 `--remote` 鉴权与外部 MCP 卡片占用态**：外部 `/mcp` 新增 `clado_sessions` 与 `clado_automations` 对等工具；`--remote` 模式统一对 `/mcp` 强制校验 Bearer/Query/Cookie Token；外部 MCP 修改卡片自动广播琥珀色「外部 MCP」卡片占用态。
- **多主会话同伴协同（Progress Guard）& 统一 6 大类事件总线与定时引擎**：支持 `clado_session_list(sinceMinutes)` / `read` / `open` / `send` 跨主会话拉起与中途插话，内置基于实质工具产出的防空转熔断器与会话浮层「全部停止」；新增 `.clado/automations.json` 周期定时唤醒（`onlyIfActive` 无活跃零 Token 跳过）与 6 大类 27 种系统事件订阅，支持用户或插件按需自由配置。

## 0.6.0-beta.5 · SVG/HTML/图片放大镜与链路弹框暗色修复、插话持久化、移除固定交付流

- **SVG / HTML(UI) / 图片放大镜与链路弹框暗色修复**：自动补全缺失 `xmlns` 的 SVG 命名空间并兼容正文裸写 `<svg>`；普通 Markdown 图片统一包入 `.zoomable.zimg` 点击全屏放大；SVG/UI/HTML 工具栏全面改为文档级委托，聊天抽屉内同步提供「预览放大」沙盒弹层；修复长按标题链路弹框顶栏在暗色模式下写死白底的问题。
- **修复中途插话（`steer`）看不到聊天且刷新丢失**：后端在 `steer` 时同步写入时间线 `blocks` 并下发实时 `steer` 事件，前端直接在对话流底部按时间顺序渲染 `[中途插话]` 气泡并自动滚动，回合结束刷新后完整保留。
- **移除硬编码「交付产物」固定流水线 UI**：移除右上角「交付产物」按钮、抽屉底部固定交接条与旧交接弹窗，顶部选区条精简为角色中立的「发给当前会话」，让工作空间内各角色按需自由协作。
- **修复空目录页发现子工作区呈现无样式蓝色超链接的问题**：将扫描发现的子工作区列表升级为液态冰晶玻璃自适应网格卡片（目录图标、画布数量徽章、悬浮微光与浅/暗双色适配），并修复异步加载覆盖问题。

## 0.6.0-beta.4 · 多角色卡片底部一体呼吸、富媒体 SVG/UI 沙盒与音视频、平台上下文解耦

- **多角色卡片空间协同（底部一体状态栏 + 1px 向下呼吸柔光）**：卡片底缘融出同色一体状态栏（`角色名 · 实时动作`）与 1px 羽化发丝光及向下垂落呼吸柔光，多角色并发操作同一卡片时自动 2.8s 轮换呼吸并支持悬浮全览、点击直达会话/代码抽屉。采用**运行时租约自动解锁**（回合期间常亮，结束/停止/报错在 `finally` 必然转入余韵，默认 15s，可在设置中心配 `0/10/15/30/60s`）。左下角目录插件零耦合不参与呼吸。
- **人设与平台工具彻底解耦 + 可查可改的平台注入文档**：内置与自定义人设只需写专业工作流；Clado 自动落盘 `~/.pi/agent/clado-context.md`（常驻自动注入）与 `~/.pi/agent/clado-reference.md`（按需查阅完整手册），设置中心支持查看真实路径、在线编辑与一键恢复默认。
- **富媒体卡片渲染（100% 标准 Markdown + `CladoBlockRegistry`）**：原生支持安全白名单 ` ```svg ` 矢量与轻动效、严格隔离沙盒 ` ```ui ` / ` ```html-preview ` UI 交互原型（桌面/手机切换 + 全屏放大）以及本地/远程 `.mp4/.webm/.mp3/.wav` 原生音视频播放器。
- **角色胶囊 MRU 排序与 1px 底光精修**：角色条按「运行中优先 → 最近对话/新建优先」自动排序，底部光条精修为 1px 羽化发丝光 + 向下投射柔光。

## 0.6.0-beta.3 · 根除内存暴涨与画布卡死、实时上下文余量与运行参数、官方模型更新与热更新

- **性能与稳定性根治**：修复流式 Markdown 渲染器死循环导致的内存暴涨与页面卡死；画布分层重构为严格 $O(V + E)$ 三色 DFS 去回边 + Kahn 拓扑排序；修复热更新 `ResizeObserver` 泄漏与 `MutationObserver` 重绘风暴。
- **实时上下文余量与 Pi 运行/压缩参数**：底栏实时展示上下文总量/已用/剩余百分比，支持快捷切换思考强度（`off`–`max`）、流式传输（`auto/sse/websocket`）、手动压缩与自动压缩触发滑块（50%–95%）；更新 DeepSeek V4.1、Claude 5.5、GPT-6.2、Gemini 4 官方模型预设。
- **零闪烁原地热更新、源码/Git Diff 抽屉与远程安全模式**：支持 `/library/doc.json` 原地零闪烁刷新与行级红删绿增 Diff、新增连线默认展开与严格单向 DAG 拦截、右侧源码与 Git Diff 抽屉、右键原生「连接到…」以及 `--remote` 安全远程模式。

## 0.6.0-beta.2 · 自由缩放对话窗、多行快捷键切换、会话管理与实时工具调用轨迹

- 对话窗口支持顶部居中横条与边缘自由拖拽缩放并持久化；输入框升级为多行自适应，支持 `Ctrl+Enter` / `Enter` 一键切换；支持同角色多会话、行内重命名、归档与安全停止保留历史；实时流式交错渲染思考过程、Markdown 正文与可折叠工具调用轨迹，待确认 `ask_user` 决策卡置底且支持自定义回答。

## 0.6.0-beta.1 · Pi 1.x SDK 内核重构、液态玻璃工作台与工作区大厅

![Clado 工作区大厅](/images/vnext-lobby.png)

![Clado 浅色液态玻璃画布与角色坞](/images/vnext-canvas-light.png)

- **内嵌 Pi 1.x SDK（`@earendil-works/pi-coding-agent@1.7.0`）并彻底瘦身**：移除约 7,000 行旧自研 Agent Harness（自定义 Provider 协议栈、ACP 外部执行器、`probe.js`、自研 MCP/Skill/Command 与调试遥测），切换为 Pi 1.x 原生 `createAgentSession`、`ModelRuntime`、`DefaultResourceLoader`、`DefaultPackageManager` 与 JSONL 会话持久化；**零阻塞式权限弹窗**。
- **工作区大厅与老代码分析引导态**：`clado start` 直接进入工作区大厅，自动识别本地仓库 Git 分支、主语言与源码文件数；进入空仓库提供 3 套分析模板（`老代码架构梳理` / `新需求拆解设计` / `测试与压测矩阵`）一键由主架构师生成架构画布。
- **统一 5 页签设置中心**：直连 `~/.pi/agent/` 原生 `auth.json`、`models.json`、`settings.json`、`mcp.json`、`skills/`、`prompts/` 与项目 `AGENTS.md`；`lofi-studio-widget` 收纳为默认关闭的可选画布组件。
- **纯正液态冰晶玻璃 UI（零 Emoji）与移动端原样等比缩放**：浅色雾白液态玻璃 + 暗色烟熏玻璃 + 棱镜按钮 + 香槟玻璃决策卡；全部浮层统一挂载在 `#clado-stage` 内部，窄屏按 `1280×820` 原样等比缩放居中，支持双指捏合缩放与拖拽，彻底消除挤叠。

## 0.5.5-beta.9 · 外部 MCP Client、技能库 (`SKILL.md`)、斜杠命令与画布文件管理

- 新增外部 MCP Client、三层 `SKILL.md` 发现、`/` 命令补全、画布行内重命名/删除与自定义人设。

## 0.5.5-beta.8 · `clado start` 工作区中心、多供应商模型配置与右下角坞

- 新增 `clado start` 一键启动、网页内本机目录选择器、多供应商模型管理与右下角对话坞。

## 0.5.5-beta.6 · 30% 灵动晶透毛玻璃 UI、自研人设下拉浮层与全新品牌徽标

- **30% 灵动晶透毛玻璃体系（彻底去除灰块）**：全部四大内置插件统一升级为 30% 晶透毛玻璃与顶部镜面高光；未选中按钮、文档行和工作流 Tab 保持全透明，仅选中项浮起为通透亮白胶囊；移动端抽屉升级为悬浮圆角液态毛玻璃卡片。
- **自研毛玻璃「人设 / 执行器」下拉浮层**：彻底替代原生系统 `<select>` 弹窗，内置角色色点、说明摘要、选中勾选与清晰高可读磨砂浮层（`84% / 88%`）。
- **全新品牌徽标与官方文档站上线**：同步全新 Clado 矢量 Logo（精细蓝点与底部柔光丝带）至产品左上角与页面 Favicon；官方文档站正式发布于 `https://godshelvis.github.io/clado-docs/`。

## 0.5.5-beta.5 · 单色透明毛玻璃 UI、移动端适配与统一语义 Tag 锚点

- **克制单色透明毛玻璃与 AI 体感柔光**：移除卡片、决策卡与插件弹窗上的四周边彩框与不透明底色，升级为浅/深双色统一透明毛玻璃；仅在 AI 活跃处理或生成时，于卡片 / 灵感面板底边中央呈现延伸至 ≥80% 宽度的羽化呼吸柔光（普通点击与静止卡片零打扰）。
- **PC / 移动端通用响应式布局与触控手势**：完整保留桌面端四角悬浮工作台，小屏（`≤ 680px`）自动适配安全区（紧凑顶栏、底栏防重叠截断、灵感/目录/弹窗切换为 Bottom Sheet 底部抽屉与 `44px` 触控热区），画布原生支持双指捏合缩放与单指拖拽。
- **统一语义 Tag 锚点（卡片 + Tag 二元连线模型）**：支持 6 色低饱和胶囊 `[新增]{#id .green}` 与无字 `5.5px` 纯色圆点 `[]{#id .amber}`（无外圈、视觉自动归左），同步支持代码块行尾注释 `// {#id .blue}`（自动提取至代码行最左侧边槽）与 Mermaid 注释 `%% {#id .green}`；支持同文档 `#tagId` 与跨文档 `other.md#tagId` 精准连线，新增 `MD_TAG_DUPLICATE_ID` 校验。

## 0.5.5-beta.4 · 轻量插件市场底座、`clado plugin` CLI 与权限审计

- 新增 `clado plugin <list|create|install|remove|search>` 完整命令行插件管理与 UI / ACP 执行器脚手架生成。
- 新增轻量 JSON 插件市场索引（内置源、工作区 `.clado/plugin-registry.json` 与远程 HTTP(S) 源）以及在线端点 `GET /library/plugin-registry`、`DELETE /library/install-plugin`。
- 新增插件权限分级风险审计（`low` / `medium` / `high`），强守护 `clado.*` 内置命名空间不可覆盖或卸载。

## 0.5.5-beta.3 · 对称「行连行」与稳定语义锚点

- 画布连线升级为 100% 标准 Markdown 对称表达：行内正文/列表行（`clado:to:line:<锚点>`）与代码块/表格/Mermaid 起点（`;to:line|code|table|mermaid:...`）均可精准落点到目标卡正文行、代码行、表格行或 Mermaid 节点。
- 引入稳定语义锚点与行号漂移兜底，新增 `MD_MEDIA_LINK_TARGET` 诊断校验；卡片与脑图双视图一致渲染目标左侧精准蓝条与点击闪烁高亮。

## 0.5.5-beta.2 · 系统级内置原生 Agent、双协议流式与跟随 AI 视角

- 新增系统级内置原生 Agent（`clado.agent`），支持 OpenAI 兼容与 Anthropic 原生双协议真 Token 流式输出（含 Prompt Caching 与可折叠思考过程）。
- 新增内置人设预设、`.clado/sessions/` 持久化多会话、本地只读代码探针、`test-cases` 脑图用例模板、面板内一键 ACP 派发开发。
- 新增原生 `ask_user` 结构化决策提问卡与 `canvas_focus` 平滑镜头引导；画布全面升级为 SSE 实时推送与 `280ms` 平滑平移「跟随 AI 视角」开关，原生支持 `.md` 一等创建。

## 0.5.5-beta.1 · 多子工作区并发 MCP 与卡片布局修复

- 单一 `clado serve <父目录>` 支持多 Agent 并发操作各自子工作区（独立写锁、选区隔离、能力与截图路由、网页切换与新标签页打开）。
- 统一按左上角蓝条中点对齐父子卡片、消除长分支甩飞同列叶卡问题；视图顺序调整为「卡片（默认）→ 脑图 → 文档」。

## 0.5.4 · 插件管理与「灵感」对话

- 左上角菜单新增插件管理（启停、配置编辑与本地安装），插件可声明式登记带 Schema 的能力供 MCP 发现调用；右下角新增「灵感」ACP 对话面板。

## 0.5.3 · 从画布选区到 MCP 编辑

- 支持 `Cmd / Ctrl + 左键` 跨三视图多选卡片并同步给 MCP `clado_workspace selection`；新增 `clado update` / `clado changelog`。

## 0.5.2 · 精确连线与模板继承

- 支持代码行、表格行与 Mermaid 节点精准连线起点、双击聚焦、长按提取独立链路、三级模板继承合并。
