# 外部接入：Streamable HTTP MCP 协议（同源对等）

除了直接使用内置 Pi 1.x 多角色工作台外，Clado 同时暴露标准 **Streamable HTTP MCP Server**，让 Claude Code、Cursor、Codex、ZCode 等任意外部 AI 客户端与内部角色**共享完全同源对等的能力边界、并发保护与实时画布占用态**。

---

## 一、实时端点与统一 `--remote` 鉴权

`clado serve` 在同一端口同时提供浏览器实时画布与标准 Streamable HTTP MCP 服务：

- **实时画布**：`http://127.0.0.1:4317/`
- **MCP 端点**：`http://127.0.0.1:4317/mcp`
- **远程安全模式（`--remote`）**：启用 `--remote` 时，`/mcp` 与网页/API 共享统一鉴权，外部客户端通过 `Authorization: Bearer <token>`（或 `?token=` / Cookie）即可安全接入。

---

## 二、10 个同源对等核心 MCP 工具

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
| **`clado_sessions`** | `list` / `read` / `open` / `send` | **同源多会话协同**：按 `sinceMinutes` 检索近期活跃会话、读取记录、拉起角色或向同伴主会话发送消息（内置 Progress Guard） |
| **`clado_automations`** | `list` / `events_catalog` / `save` / `delete` / `pause` / `resume` / `run_now` | **同源自动化引擎**：管理周期定时唤醒（支持 `onlyIfActive` 零消耗跳过）与 6 大类系统事件订阅 |

---

## 三、卡片级并发自动 Rebase、幂等防重与外部占用态

1. **服务端卡片级自动 Rebase**：在按工作区串行落盘锁的基础上，服务端通过 `revisionJournal` 追踪每次提交触碰的根卡片集合。多个会话或外部 MCP 客户端并发写入同一文档的**不同卡片**时，服务端自动无感 Rebase（返回 `rebased: true`），无需客户端手动重试；而并发覆写**同一张卡片**仍严格返回 `409` 防止误覆盖。
2. **写工具 `idempotencyKey` 幂等防重**：`clado_documents`、`clado_nodes`、`clado_links`、`clado_batch`、`clado_templates` 均支持传入可选 `idempotencyKey`（服务端 5 分钟防重缓存，网络超时重试安全返回 `idempotentReplay: true`）。
3. **外部 MCP 自动卡片占用态**：外部客户端通过 `/mcp` 写入画布时，画布自动在该卡片底部亮起琥珀色 **`外部 MCP · 正在编辑/新建/删除/连线`** 状态栏，写入完成后自动切入过去式余韵，无需外部 Agent 手动声明锁。

### 外部客户端接入示例（Claude Code / Cursor / ZCode）

```json
{
  "mcpServers": {
    "clado": {
      "url": "http://127.0.0.1:4317/mcp",
      "headers": {
        "Authorization": "Bearer <仅 --remote 模式需要>"
      }
    }
  }
}
```

配合 `clado install <项目路径> --to <客户端>` 安装单文件 `SKILL.md`，外部 AI 即可自动掌握画布语法规范与校验闭环。
