# 统一 5 页签设置中心

Clado 将模型配置、运行/压缩参数、角色人设、扩展生态、平台注入文档与外观设置全部整合进**单一「设置中心」**（在大厅右上角、画布左上角胶囊或角色坞模型选择器均可一键直达），直连 **Pi 1.x 原生配置目录（`~/.pi/agent/` 与项目 `.pi/`）**。

![Clado 统一 5 页签设置中心](/images/vnext-settings.png)

---

## 五大页签功能总览

| 页签 | 对应的底层文件 / 机制 | 核心能力 |
| --- | --- | --- |
| **1. 模型与供应商** | `~/.pi/agent/auth.json`、`models.json`、`settings.json` | 配置 DeepSeek（`deepseek-flash` / `deepseek-v4-pro` 1M）、Anthropic（Claude 5.5）、OpenAI（GPT-6.2）、Google（Gemini 4）、OpenRouter、本地 Ollama 或自定义代理；支持每供应商编辑最大上下文窗口与最大输出；内置思考强度、流式传输、自动压缩比例滑块（50%–95%）、保留最近 Tokens、缓存预热与自动重试设置 |
| **2. 角色与模板** | `~/.pi/agent/clado-roles.json` | 查看内置 4 个专业角色（`主架构师` / `开发落地` / `测试验证` / `归档整理`）并自由增删自定义角色；人设只需写专业工作流与质量标准，平台工具上下文由 Clado 自动注入 |
| **3. 扩展与能力** | Pi `DefaultPackageManager`、`mcp.json`、`skills/`、`prompts/`、`clado-canvas-components.json` | 统一管理内置 `clado-canvas-bridge`、Pi Packages（`npm:` / `git:` 安装移除）、原生 MCP 服务器开关与导入、Skills、`/Commands` 以及可选画布组件（如默认关闭的 `lofi-studio-widget`） |
| **4. 工作区与平台上下文** | `<项目>/AGENTS.md`、`.clado/automations.json`、`~/.pi/agent/clado-context.md`、`clado-reference.md` | 同页切换编辑项目 `AGENTS.md`、配置**定时唤醒与事件订阅（含一键「记忆记录专员」、6 大类系统事件与全局暂停）**、查看/编辑/恢复默认 `clado-context.md`，以及在线查阅完整参考手册 `clado-reference.md` |
| **5. 外观与连接** | 浏览器偏好 + `/mcp` 端点 | 浅色液态玻璃 / 暗色烟熏玻璃切换、**卡片「刚刚编辑了」交互后消退时长（`0 / 10 / 15 / 30（默认）/ 60` 秒，未操作 30 分钟自动清空）**、导出高清画布 PNG 截图、一键复制外部 `/mcp` 端点地址 |
