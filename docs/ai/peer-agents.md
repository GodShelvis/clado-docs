# 平级主会话协同、进展熔断与工作区定时巡检

Clado 将**所有角色会话（新建会话、老会话与被唤醒的同伴主会话）完全统一在同一个平级会话池中**——没有强制的上下级苦力或固定流水线，任意角色都可以按需跨会话沟通、拉起同伴或由定时/事件引擎自动唤醒。

---

## 一、多主会话同伴协同工具（内部 & 外部 `/mcp` 同源对等）

| 工具名 | 能力 | 典型场景 |
| --- | --- | --- |
| **`clado_session_list`** | 列出工作区主会话，支持 `sinceMinutes` 过滤近期活跃会话 | 扫描最近指定时间窗口内活跃过的同伴会话 |
| **`clado_session_read`** | 分页读取指定同伴会话的对话摘要与工具记录 | 读取同伴角色刚确认的决策、代码或画布修改记录 |
| **`clado_session_open`** | 按 `roleId` 查找或拉起同伴主会话（默认复用该角色最近会话；未知 `roleId` 严格报错并列出全部可用角色） | 拉起内置、工作区或插件注册的专业角色介入并行协作 |
| **`clado_session_send`** | 向目标主会话发送协作消息：空闲时自动唤醒执行，运行中自动 `steer` 中途插话；同伴分身会话与主会话自动加载完全一致的插件与 MCP 工具 | 跨会话同步实现偏差、测试结论或触发下游检查 |

> 角色注册表支持内置、插件/Pi 包（`agents/`、`roles/`）、工作区（`.clado/roles/`、`.pi/agents/`、`.claude/agents/`）及全局定义，详见 [设置中心与自定义角色 Schema](/ai/configuration-panel)。

---

## 二、进展熔断（Progress Guard）与全局「全部停止」

真实的研发协作往往需要两个角色多轮往复沟通（架构 ↔ 开发 ↔ 测试），机械按固定跳数截断会打断正常协作；而放任空转客套则会烧 Token。Clado 采用**基于实质进展的防空转熔断器（Progress Guard）**：

- **有实质产出即清零**：只要双方任意一方执行了实质性工具调用（修改画布 `clado_create/update/nodes/links`、修改源码 `edit/write`、执行 `bash` 命令或发起 `ask_user` 决策），该对会话的空转计数立即归零，正常协作不受跳数限制；
- **连续 3 轮空转才熔断**：仅当同一对会话连续 3 轮互发消息且无任何实质工具产出时，系统自动熔断并提示角色总结进展交由人类拍板；
- **会话浮层一键「全部停止」**：点击抽屉标题打开会话浮层，当有后台/多会话并发运行时顶栏显示红色 **`全部停止`**（调用 `POST /library/agent/sessions { action: 'abort_all' }`），一键中止所有运行中的会话。

---

## 三、统一 6 大类系统事件总线与工作区定时引擎

为了支撑各类后台自动化巡检与事件驱动工作流，Clado 在服务端提供完全中立的统一事件总线与定时调度原语（规则持久化于 `.clado/automations.json`，在 **设置中心 → 工作区与平台上下文 → 定时唤醒与事件订阅** 与 `clado_automations` 工具中均可由用户或插件自由配置）：

### 1. 周期定时唤醒与 `onlyIfActive` 零 Token 跳过
- 支持按自定义间隔（分钟）定时唤醒任意目标角色或会话，并指定活跃会话扫描窗口；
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
