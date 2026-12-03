# 平级主会话协同、进展熔断与工作区定时巡检

Clado 将**所有角色会话（新建会话、老会话与被唤醒的同伴主会话）完全统一在同一个平级会话池中**——没有强制的上下级苦力或固定流水线，任意角色都可以按需跨会话沟通、拉起同伴或由定时/事件引擎自动唤醒。

---

## 一、多主会话同伴协同工具（内部 & 外部 `/mcp` 同源对等）

| 工具名 | 能力 | 典型场景 |
| --- | --- | --- |
| **`clado_session_list`** | 列出工作区主会话，支持 `sinceMinutes` 过滤近期活跃会话 | 「记忆记录专员」扫描最近 20 分钟内活跃过的会话 |
| **`clado_session_read`** | 分页读取指定同伴会话的对话摘要与工具记录 | 归档员或测试验证读取架构师/开发刚确认的决策与修改 |
| **`clado_session_open`** | 按 `roleId` 查找或拉起同伴主会话（默认复用该角色最近会话） | 主架构师拉起测试或安全审计角色介入 |
| **`clado_session_send`** | 向目标主会话发送协作消息：空闲时自动唤醒执行，运行中自动 `steer` 中途插话 | 开发向架构师同步实现偏差、或向测试同步最新验证入口 |

---

## 二、进展熔断（Progress Guard）与全局「全部停止」

真实的研发协作往往需要两个角色多轮往复沟通（架构 ↔ 开发 ↔ 测试），机械按固定跳数截断会打断正常协作；而放任空转客套则会烧 Token。Clado 采用**基于实质进展的防空转熔断器（Progress Guard）**：

- **有实质产出即清零**：只要双方任意一方执行了实质性工具调用（修改画布 `clado_create/update/nodes/links`、修改源码 `edit/write`、执行 `bash` 命令或发起 `ask_user` 决策），该对会话的空转计数立即归零，正常协作不受跳数限制；
- **连续 3 轮空转才熔断**：仅当同一对会话连续 3 轮互发消息且无任何实质工具产出时，系统自动熔断并提示角色总结进展交由人类拍板；
- **会话浮层一键「全部停止」**：点击抽屉标题打开会话浮层，当有后台/多会话并发运行时顶栏显示红色 **`全部停止`**（调用 `POST /library/agent/sessions { action: 'abort_all' }`），一键中止所有运行中的会话。

---

## 三、统一 6 大类系统事件总线与工作区定时引擎

为了支撑如**「记忆记录专员（每 10 分钟扫描近 20 分钟活跃会话沉淀 `AGENTS.md`）」**或**「某核心卡片/Tag 变更后自动唤醒复核」**的后台工作流，Clado 在服务端内置了统一事件总线与定时调度引擎（规则持久化于 `.clado/automations.json`，在 **设置中心 → 工作区与平台上下文 → 定时唤醒与事件订阅** 与 `clado_automations` 工具中均可管理）：

### 1. 定时巡检与 `onlyIfActive` 零 Token 跳过
- 一键启用内置 **「记忆记录专员」** 预设（默认每 `10` 分钟检查一次、活跃窗口 `20` 分钟，目标角色 `archivist`）；
- 开启 **`onlyIfActive`** 后，若扫描窗口内没有其他会话发生过对话或活动，调度器在服务端直接以 **0 Token** 跳过并记录空转跳过次数，绝不白烧费用。

### 2. 6 大类 27 种统一系统事件
| 类别 | 包含事件 |
| --- | --- |
| **会话生命周期** | `session.turn_completed` / `turn_stopped` / `turn_error` / `created` / `archived` / `message_received` / `waiting_user` |
| **画布与卡片变更** | `doc.created/updated/renamed/deleted`、`card.created/updated/deleted/moved`、`link.connected/disconnected`、`tag.changed`、`diagnostics.changed` |
| **源码与 Git 变更** | `code.file_changed`、`git.diff_changed`、`git.branch_changed` |
| **记忆与上下文** | `memory.updated`、`context.compacted` |
| **定时与活跃度** | `schedule.tick`、`workspace.idle` |
| **人类显式操作** | `human.selection_sent`、`human.rollback`、`human.canvas_switched` |

所有事件订阅规则均支持按 `file` / `card` / `tag` / `roleId` 精确过滤，并内置**防自触发排除**（规则唤醒的角色自身产出的事件不会反向触发同一规则）、**防抖合并**（默认 `4s` 合并连续编辑事件为一次唤醒）与**一键全局暂停**。
