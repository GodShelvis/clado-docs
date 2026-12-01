# `clado.agent` · 液态玻璃多角色坞

`clado.agent` 是 Clado 右下角的**液态冰晶玻璃角色协作坞**，承载 Pi 1.x 多角色对话、交互式香槟玻璃决策卡、画布快照回退、设计→交付一键交接以及统一 5 页签设置中心。

<div class="plugin-meta">
  <div class="plugin-meta-item"><span>插件 ID</span><code>clado.agent</code></div>
  <div class="plugin-meta-item"><span>底层引擎</span><strong>Pi 1.x SDK（@earendil-works/pi-coding-agent）</strong></div>
  <div class="plugin-meta-item"><span>视觉材质</span><strong>液态冰晶玻璃（浅色） / 暗夜烟熏玻璃（暗色） · 零 Emoji</strong></div>
  <div class="plugin-meta-item"><span>位置</span><strong>画布右下角（移动端随 #clado-stage 原样等比缩放）</strong></div>
</div>

![clado.agent 浅色液态玻璃角色坞](/images/vnext-canvas-light.png)

![clado.agent 暗色烟熏玻璃角色坞](/images/vnext-canvas-dark.png)

---

## 一、三层极简结构

1. **底部液态玻璃输入栏（Composer）**：
   - 左侧微光图标一键展开/收起对话抽屉；
   - 中间紧凑模型胶囊（如 `sonnet-4-5 ▾`）支持秒切已配置模型或直达设置中心；
   - 输入框键入 `/` 自动弹出 Pi 原生 `prompts/` 斜杠命令补全；
   - 右侧棱镜玻璃「发送 / 停止」按钮。
2. **上方多角色胶囊条（Role Strip）**：
   - 默认提供 `主架构师`、`开发落地`、`测试验证` 三个常驻角色，底部配有 `2px` 低饱和渐变细条区分阶段；
   - 点击尾端 `+` 可随时基于内置或自定义角色模板派生新会话。
3. **按需展开的液态玻璃抽屉（Drawer）**：
   - 顶部显示当前角色名、阶段徽章、**`回退`**（1 键恢复本轮前画布快照）与 `收起`；
   - 中部实时流式渲染用户棱镜气泡、紧凑 Pi 工具执行日志（`Pi · read · clado_nodes`）以及 **`ask_user` 香槟玻璃决策卡**；
   - 底部提供 `流转至下一阶段` 快捷交接按钮（`交给开发落地` / `交给测试验证`）。

---

## 二、关联专章

- [Pi 1.x 引擎总览与多角色协作 →](/ai/vertical-agent)
- [统一 5 页签设置中心 →](/ai/configuration-panel)
- [工具集与零弹窗执行策略 →](/ai/tools-and-permissions)
