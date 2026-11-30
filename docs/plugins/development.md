# 插件与工具开发协议

Clado 采用**「插件即能力容器」**的大一统扩展模型：
- **插件（Plugin）** 是分发、权限审计、沙箱隔离与生命周期管理的包单元；
- **视图（UI Surface）** 与 **工具（Tool / Capability）** 是插件对外声明的两类能力；
- **内置能力与外部插件共享同一套工具总线**：内置 Agent 直接调它、外部 AI 通过 MCP 协议适配器调它、人类通过 PC 快捷键与手机长按动作气泡也触发它。

---

## 一、插件的三种能力形态

一个插件无需强行绑定 UI，可在 `clado-plugin.json` 中按需组合声明：

| 插件形态 | 声明内容 | 谁来使用 | 典型场景 |
| --- | --- | --- | --- |
| **① 纯视图插件（`ui`）** | 只声明 `ui` + `mounts` | 人类在画布或边栏浏览操作 | 图例面板、状态看板、主题扩展 |
| **② 纯工具插件（`tool`）** | 只声明 `tools`（**无需 `ui` 和 `mounts`**） | 内置 Agent、外部 MCP、其它插件 | 内网穿透隧道、文档批处理、Git 探针、外部工单同步 |
| **③ 混合插件（`hybrid`）** | 同时声明 `ui` + `tools` | **人机双向共治**：人看/点/选中，AI 读/写/改状态 | 文档目录、**画布便签**、评审批注、接口调试卡 |

---

## 二、单实例 vs 多实例（画布对象模型）

插件可在清单中通过 `instanceMode` 声明实例生命周期：

### 1. 单实例（`instanceMode: "singleton"`，默认）
整个工作区全局唯一，挂载在四角槽位、侧边栏或后台运行（例如 `clado.directory`、`clado.brand`、内网穿透工具）。

### 2. 多实例（`instanceMode: "multi"` · 画布实体对象）
允许用户在画布上创建任意多个独立实例（例如 **画布便签 `acme.sticky`**、自定义状态卡、外部媒体小组件）：
- **稳定实例 ID**：每个实例拥有唯一 ID（如 `note-1`、`note-2`），自带画布坐标或锚定目标；
- **纯文本持久化**：实例状态由内核统一持久化在工作区 `.clado/objects/` 纯文本中，随 Git 协作，零私有二进制数据库；
- **单/批量 AI 工具接口**：多实例插件通过标准工具暴露给 AI：
  - `list_instances`：列举当前画布全部实例摘要；
  - `read_instance({ ids: ["note-1"] | "all" })`：读取单个或多个指定实例；
  - `create_instance` / `update_instance({ id, patch })` / `delete_instance({ id })`；
- **统一 AI 现场感**：当 AI 调用 `update_instance("note-1")` 时，内核通过 SSE 通知画布，对应实例卡片自动亮起底边 ≥80% 羽化 AI 处理柔光并实时刷新。

---

## 三、统一选区协议（含子区域默认代画 & 高级自绘）

所有声明了 `selectable: true` 的画布对象——无论是 Markdown 卡片、语义 Tag、多实例便签，还是某个插件内部声明的特定子区域——被人类选中后，都统一汇总到同一份标准选区快照中并同步给 AI：

```json
{
  "selection": [
    { "kind": "card", "id": "支付网关", "file": "payment-flow.md" },
    { "kind": "plugin-instance", "pluginId": "acme.sticky", "instanceId": "note-1", "summary": "确认超时防重扣" },
    { "kind": "plugin-target", "pluginId": "acme.music", "instanceId": "player-1", "targetKind": "track", "targetId": "song-1", "summary": "晴天 · 周杰伦" }
  ]
}
```

### 子区域选中标识的两档渲染策略
| 档位 | 配置方式 | 效果说明 |
| --- | --- | --- |
| **默认档（宿主代画）** | `selectionRender: "default"`（默认），元素标 `data-clado-selectable="song-1"` | SDK 自动套用与主画布一致的 Clado 蓝色微光选中边框，开发者**零 CSS 成本** |
| **高级档（插件自绘）** | `selectionRender: "custom"`，监听 `plugin.onSelectionChange(ids)` | 宿主不强行套框，仅实时推送选中 ID 集合，由插件完全自由绘制专属选中动效（如跳动音波条、定制高亮） |

---

## 四、两级上下文菜单协议（实时动态计算）

当用户在插件上**长按（移动端）或右键（PC）**时，SDK 自动按「就近冒泡」识别目标并向宿主请求弹出统一毛玻璃菜单（菜单渲染在主宿主视口层，**绝不被插件小 iframe 裁切**）：

1. **模式 1（默认容器级）**：长按插件普通空白/边框区域，宿主自动提供标准容器菜单（选中给 AI / 调整大小 / 移除），插件可选追加容器动作；
2. **模式 2（精细子区域级）**：插件在特定元素上声明 `data-clado-target="<kind>"` 与 `data-clado-id="<id>"`，并注册实时回调：

```js
const plugin = await window.CladoPluginSDK.connect();

plugin.onResolveContextMenu(({ target, selection, instanceId }) => {
  if (target?.kind === 'track') {
    const liked = isTrackLiked(target.id);
    return [
      { id: 'toggle-like', label: liked ? '移除喜欢' : '加入喜欢', icon: liked ? 'heart-off' : 'heart' },
      { id: 'select-track', label: '选中这首歌给 AI', toggleSelect: true },
    ];
  }
  // 未命中子区域时，返回容器级补充动作（与宿主默认容器菜单合并）
  return [
    { id: 'toggle-size', label: '放大 / 还原组件' },
  ];
});
```

---

## 五、宿主键位与多端触发调度（`keybindings`）

键位**不要求必须是原生工具**——任何内置或外部插件只要声明了工具，就可以在 `clado-plugin.json` 中声明推荐键位与生效位置：

```json
{
  "contributes": {
    "tools": [
      { "id": "create", "title": "新建便签", "exposeToAgent": true, "contexts": ["canvas", "card"] }
    ],
    "keybindings": [
      { "key": "N", "tool": "acme.sticky/create", "when": "canvas && !typing" }
    ]
  }
}
```

- **一次声明，三端生效**：PC 端响应快捷键与右键菜单；移动端自动投影到对应 `contexts` 的长按动作气泡与 `/` 全局指令列表；AI 端自动进入内置 Agent 与 MCP 工具路由；
- **安全与冲突优先级**：
  1. `Esc` 等内核安全键不可被覆盖；
  2. 光标位于输入框（`typing`）时单字母快捷键自动静音；
  3. 冲突裁决严格遵循 **`用户自定义改键 > 官方内置默认键 > 外部插件建议键`**，外部插件无法悄悄抢占核心键位。

---

## 六、清单示例（多实例混合插件 `clado-plugin.json`）

```json
{
  "manifestVersion": 2,
  "id": "acme.sticky",
  "name": "画布便签",
  "version": "1.0.0",
  "kind": "hybrid",
  "instanceMode": "multi",
  "selectable": true,
  "selectionRender": "default",
  "engines": { "clado": "^0.6.0" },
  "protocols": ["2.0"],
  "entrypoints": { "ui": { "path": "ui/index.html" } },
  "permissions": [
    "ui.mount:canvas-object",
    "canvas.selection.participate",
    "objects.storage.own"
  ],
  "contributes": {
    "mounts": [{ "id": "note", "slot": "canvas-object" }],
    "tools": [
      { "id": "list_instances", "description": "列举画布上所有便签", "exposeToAgent": true },
      { "id": "read_instance", "description": "读取指定一个或多个便签内容", "exposeToAgent": true },
      { "id": "create_instance", "title": "新建便签", "contexts": ["canvas", "card"], "exposeToAgent": true },
      { "id": "update_instance", "description": "更新指定便签内容或颜色", "exposeToAgent": true }
    ],
    "keybindings": [
      { "key": "N", "tool": "acme.sticky/create_instance", "when": "canvas && !typing" }
    ]
  }
}
```

> 纯工具插件（`kind: "tool"`）只需省略 `entrypoints.ui` 与 `contributes.mounts`，改为声明后台 `entrypoints.worker`（或 ACP `executors`）与 `contributes.tools` 即可。

---

## 七、脚手架与本地调试 CLI

```bash
# 生成多实例/UI/纯工具/执行器脚手架
clado plugin create acme.sticky ./my-sticky --kind ui
clado plugin create acme.tunnel ./my-tunnel --kind tool
clado plugin create acme.coder  ./my-coder  --kind executor

# 权限审计并安装到目标工作区
clado plugin install ./my-sticky /path/to/your-workspace
clado serve /path/to/your-workspace --experimental-plugins
```
