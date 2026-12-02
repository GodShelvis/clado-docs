# `clado.agent` · 液态玻璃多角色坞

`clado.agent` 是 Clado 右下角的**液态冰晶玻璃多角色协作坞**，承载 Pi 1.x 多角色自由对话、交互式香槟玻璃决策卡、中途插话纠偏、画布快照回退、对话内 SVG/HTML 沙盒预览以及统一 5 页签设置中心。

<div class="plugin-meta">
  <div class="plugin-meta-item"><span>插件 ID</span><code>clado.agent</code></div>
  <div class="plugin-meta-item"><span>底层引擎</span><strong>Pi 1.x SDK（@earendil-works/pi-coding-agent）</strong></div>
  <div class="plugin-meta-item"><span>视觉材质</span><strong>液态冰晶玻璃（浅色） / 暗夜烟熏玻璃（暗色） · 零 Emoji</strong></div>
  <div class="plugin-meta-item"><span>位置</span><strong>画布右下角（支持左上/顶/左隐形边缘自由拖拽缩放）</strong></div>
</div>

![clado.agent 浅色液态玻璃角色坞](/images/vnext-canvas-light.png)

![clado.agent 暗色烟熏玻璃角色坞](/images/vnext-canvas-dark.png)

---

## 一、三层液态玻璃结构

1. **底部自适应多行输入栏（Composer）**：
   - 左侧微光图标一键展开/收起对话抽屉；
   - 中间紧凑模型胶囊（如 `sonnet-4-5 ▾`）支持秒切已配置模型或直达设置中心，紧邻**实时上下文余量进度条**（点击可速调思考强度、流式传输或一键手动压缩）；
   - 输入框自动撑高，默认 **`Enter` 换行、`Ctrl/⌘+Enter` 发送**，右侧支持一键切换 `Ctrl↵ 发送` ↔ `↵ 发送`；键入 `/` 自动弹出 Pi 原生 `prompts/` 斜杠命令补全；
   - 运行中不锁死输入框，直接发送即触发**中途插话纠偏（`steer`）**并即时按时间顺序显示在对话流中；右侧棱镜玻璃按钮在运行期切换为安全「停止」（保留已生成正文与工具记录）。
2. **上方多角色胶囊条（Role Strip · MRU 排序）**：
   - 角色按**运行中优先 → 最近对话/新建优先（MRU）**动态排序，胶囊底缘采用克制的 **`1px` 羽化发丝光与向下弥散柔光**；
   - 内置 `主架构师`、`开发落地`、`测试验证`、`归档整理` 及任意自定义角色均完全平等，**不再绑定固定「设计 → 交付」流水线**，工作流由各角色人设按需自由协作；
   - 点击尾端 `+` 可随时基于内置或自定义角色模板派生新会话。
3. **可自由缩放的液态玻璃抽屉（Drawer）**：
   - 支持拖拽左上角、顶部与左侧边缘自由调整宽高（自动持久化到 `localStorage`，双击左上角复原）；
   - 点击抽屉标题弹出磨砂会话管理浮层，支持同角色多会话并发、重命名、归档与恢复；右上角附 **`回退`**（1 键恢复本轮前画布快照）与 `收起`；
   - 对话流完整渲染富文本 Markdown、可折叠的实时 Pi 工具轨迹、`[中途插话]` 气泡、始终置底的 **`ask_user` 香槟玻璃决策卡**，以及针对 `svg` / `ui` / `html` 代码块的右上角 **`预览放大`** 磨砂沙盒弹层。

---

## 二、画布选区联动

在画布中框选或多选卡片后，顶部悬浮选区条提供角色中立的 **`发给当前会话`**（自动将选中卡片上下文注入当前活跃角色会话并聚焦输入框）与 **`完成`**，无论是请架构师评审、让开发落地还是请单测专家补用例，都由你当前选中的角色自然接手。

---

## 三、关联专章

- [Pi 1.x 引擎总览与自由多角色协作 →](/ai/vertical-agent)
- [实时画布协同、卡片底缘呼吸与代码 Diff →](/ai/live-collaboration)
- [人设解耦与平台上下文自动注入 →](/ai/memory-and-context)
- [统一 5 页签设置中心 →](/ai/configuration-panel)
- [工具集与零弹窗执行策略 →](/ai/tools-and-permissions)
