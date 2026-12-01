# 快速开始与安装

只需不到 1 分钟，即可在本地启动 Clado 空间画布工作台（内嵌 Pi 1.x 引擎与 Streamable HTTP `/mcp` 服务）。

## 环境要求

- **Node.js >= 22.19**（Pi 1.x SDK 运行要求）
- 现代浏览器（Chrome / Edge / Safari / 移动端浏览器）

## 安装 Clado

::: code-group

```bash [灰度最新版（推荐）]
npm install -g cladogram@beta --registry=https://registry.npmjs.org/
```

```bash [正式稳定版]
npm install -g cladogram --registry=https://registry.npmjs.org/
```

```bash [免安装直接运行]
npx cladogram@beta start
```

:::

安装完成后验证版本：

```bash
clado version
clado help
```

## 启动方式一：从工作区大厅进入（推荐）

直接运行 `clado start` 启动本地桌面级 Web 应用并进入**工作区大厅**：

```bash
clado start
```

在大厅中可以：
- 浏览最近打开的项目（自动显示 Git 分支、源码语言、画布数量与「待分析」标识）；
- 点击「打开本地目录」浏览电脑文件夹，或点击「+ 新建工作区」；
- 点击右上角「设置」在统一设置中心配置 Pi 模型供应商与扩展能力。

![Clado 工作区大厅](/images/vnext-lobby.png)

## 启动方式二：直接打开指定项目目录

```bash
clado serve ./my-project
```

终端会输出服务地址：

```text
Clado 实时画布：http://127.0.0.1:4317/
MCP：http://127.0.0.1:4317/mcp
工作区：/path/to/my-project
```

### 打开已有代码库：老代码分析引导态

如果目标目录是一个尚未建立画布的代码仓库，Clado 会自动检测源码文件数并弹出液态玻璃引导卡，提供 **老代码架构梳理** / **新需求拆解设计** / **测试与压测矩阵** 三套模板，一键由「主架构师」扫描代码并绘制清晰架构图，也可以直接跳过新建空白画布：

![Clado 老代码分析引导](/images/vnext-empty-onboarding.png)

### 进入空间画布工作台（浅色 / 暗色）

- **左上角**：`< 大厅 | 项目名 | 设置` 极简玻璃胶囊；
- **右上角**：`卡片 / 脑图 / 文档` 三视图切换与 `→ 交付产物` 按钮；
- **左下角**：`画布 N | 文件名` 目录抽屉（支持搜索、新建、重命名、删除与查看源文）；
- **右下角**：多角色坞（`主架构师` / `开发落地` / `测试验证` / `+`），支持快速切模型、`/` 命令补全、画布回退与一键流转交付。

![Clado 浅色液态玻璃画布](/images/vnext-canvas-light.png)

![Clado 暗色烟熏玻璃画布](/images/vnext-canvas-dark.png)

## 为外部 AI 客户端安装 Skill（可选）

如果希望外部客户端（Claude Code / Cursor / Codex / ZCode 等）通过 `/mcp` 协同读写同一份画布：

```bash
clado install /path/to/your-project --list
clado install /path/to/your-project --to zcode
```

## 一键导出离线 HTML 交付

评审定稿后，可将当前工作区打包成**零外部依赖的单文件只读 HTML**：

```bash
clado build ./my-project
clado build ./my-project --out ./dist/architecture.html --mode=cards --strict
```
