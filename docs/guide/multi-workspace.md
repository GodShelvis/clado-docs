# 多子工作区并发协作

在实际研发中，往往会在同一个总目录下同时推进多个需求或模块，并让多个 AI Agent 各自负责一个子目录。Clado 原生支持**单一 `clado serve` 实例承载多个隔离的子工作区**。

## 单工作区 vs 大目录多子工作区

### 模式 A：单项目工作区

在单个项目根目录启动，所有标准 `.md` 画布文档位于 `<项目>/.clado/doc/`：

```bash
clado serve /projects/order-service
```

### 模式 B：大目录启动，多子工作区并发

在一个父目录下启动一次 `clado serve`：

```text
/projects/requirements/               ← 在这里启动一次 clado serve
├── req-order-refund/                 ← Agent A 的独立子工作区
│   └── .clado/doc/refund-flow.md
├── req-inventory-lock/               ← Agent B 的独立子工作区
│   └── .clado/doc/lock-design.md
└── req-test-cases/                   ← Agent C 的独立子工作区
    └── .clado/doc/qa-cases.md
```

启动命令完全一致：

```bash
clado serve /projects/requirements
```

## 并发隔离与安全边界

```mermaid
flowchart TB
  A1["Agent A (refund)"] -->|"workspace: .../req-order-refund"| G["单一 Clado MCP 入口 :4317/mcp"]
  A2["Agent B (inventory)"] -->|"workspace: .../req-inventory-lock"| G
  A3["Agent C (qa)"] -->|"workspace: .../req-test-cases"| G

  G --> W1["子工作区锁 #1 · 独立选区 · 独立 SSE"]
  G --> W2["子工作区锁 #2 · 独立选区 · 独立 SSE"]
  G --> W3["子工作区锁 #3 · 独立选区 · 独立 SSE"]
```

- **路径边界保护**：每次 MCP 请求传入的 `workspace` 必须位于 `clado serve` 启动目录之内（含自身或任意子目录），越界路径一律拒绝。
- **零阻塞并行写盘**：每个子工作区维护**独立的写锁、版本号、画布选区、插件能力表与截图路由**。Agent A 修改 `req-order-refund` 时，Agent B 同时修改 `req-inventory-lock` 互不阻塞、绝不串台。
- **首页与左上角快捷入口**：首页严格聚焦当前启动项目下的真实 `.clado` 子工作区卡片，支持搜索与「+ 新建子工作区」；进入画布后，左上角 Logo 点击返回首页，右侧 `[工作区名 ▾]` 展开运行态下拉菜单（深浅色切换、当前模型与群数、打开设置、返回首页），左下角目录专注当前工作区的画布层级树。
- **画布隔离、源码共享与配置继承**：子工作区的画布文档与话题群持久化在子目录 `.clado/` 下；Agent 读取/编辑代码、检索 `#文件` 与执行测试时自动面向父项目源码根目录；同时子工作区自动继承主项目的角色人设、群套组（Team Bundles）与官方预设开关配置。
- **工作流与群套组直选启动**：空白子工作区仅呈现工作流卡片并自动隐藏右下角聊天框；点选内置工作流、自定义群套组或插件贡献的工作流后立即按套组初始化成员与 `main`，并直接展开群聊开始协作。

::: tip 按需懒初始化
当外部 MCP 客户端首次对尚未创建 `.clado/` 的子目录发起 `clado_workspace init` 或 `clado_documents create` 时，服务端会自动初始化该子工作区并立即出现在浏览器切换列表中，无需重启 `clado serve`。
:::
