# 外部接入：MCP 协议与 ACP 派单

除了直接使用内置的「灵感」Agent 与分身团队外，Clado 同时扮演开放的**双向协议枢纽**：既可以作为标准 **Streamable HTTP MCP Server** 供外部 AI 客户端接入操作画布，也可以作为调度台通过 **ACP（Agent Client Protocol）** 将定稿规格派发给外部本地编码工具。

---

## 一、对内接入：Streamable HTTP MCP Server

`clado serve` 在同一个本机端口同时提供浏览器实时画布与标准 Streamable HTTP MCP 服务：

- **实时画布**：`http://127.0.0.1:4317/`
- **MCP 端点**：`http://127.0.0.1:4317/mcp`

### 8 个高内聚核心 MCP 工具

| 工具名 | 核心动作（`action`） | 典型用途 |
| --- | --- | --- |
| **`clado_workspace`** | `init` / `inspect` / `workspaces` / `search` / `validate` / `selection` | 工作区盘点、全文搜索、全量诊断、**读取人类在画布上选中的卡片或多实例对象（`selection`）** |
| **`clado_templates`** | `list` / `read` / `create` / `update` / `delete` / `pull` / `push` | 管理项目模板与本机模板库，支持继承合并与双向同步 |
| **`clado_documents`** | `list` / `read` / `create` / `copy` / `update` / `rename` / `delete` | 标准 `.md` 文档级分级读取与写入，重命名自动重写跨文档引用 |
| **`clado_nodes`** | `read` / `query` / `create` / `insert` / `update` / `rename` / `move` / `delete` | 按标题路径定位节点、上下游链路查询与唯一原文局部替换 |
| **`clado_links`** | `list` / `connect` / `disconnect` | 在正文行、代码行、表格行或 Mermaid 节点与语义 `#tag` 间建立/断开精准连线 |
| **`clado_batch`** | `operations`（1–100 步） | 事务化批量执行混合操作，支持 `dryRun: true` 预演，任一步失败整批原子回滚 |
| **`clado_capabilities`** | `list` / `call` | 动态发现并调用所有已启用外部插件暴露的工具与多实例能力 |
| **`clado_screenshot`** | 直接调用（`mode` / `scope` / `source` / `viewId`） | 获取当前画布实机渲染 PNG 截图用于视觉自检 |

### 外部客户端接入示例（Claude Code / Cursor / ZCode）

```json
{
  "mcpServers": {
    "clado": {
      "url": "http://127.0.0.1:4317/mcp"
    }
  }
}
```

配合 `clado install <项目路径> --to <客户端>` 安装单文件 `SKILL.md`，外部 AI 即可自动掌握画布语法规范与校验闭环。

---

## 二、对外派发：ACP 本地编码执行器

当你在 Clado 画布上与内置架构师/测试分身完成方案评审与测试用例树定稿后，也可以切换到 **`派发开发`** 模式，通过 ACP 协议将当前画布规格与选中节点一键打包派发给本机安装的外部 Coding Agent（如 ZCode、Claude Code、Codex）：

```mermaid
sequenceDiagram
  participant H as 人类与内置灵感 Agent
  participant S as Clado 服务端（ACP 桥）
  participant E as 本地 ACP 执行器（ZCode / Codex / Claude Code）

  H->>S: 审阅拍板画布架构卡 + 测试用例树，点击「派发开发」
  S->>E: 启动受控子进程并经 ACP 传入规格文档、选中范围与工作区路径
  E-->>S: 实时回传编码进度与修改文件流
  S-->>H: 在单人面板展示流式执行状态
  H->>S: 切换「Diff 验收」模式，调用 probe_git_diff 逐项核对实现与画布契约
```
