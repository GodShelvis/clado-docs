# `clado.agent` · 灵感 Agent 壳体插件

`clado.agent` 是 Clado 四大受保护内置 UI 插件之一，负责承载**灵感 Agent 与平级分身团队的 30% 晶透毛玻璃视觉外壳**。本页聚焦其作为 UI 插件的挂载形态与视觉规范；关于底层上下文、缓存分段、平级分身与调优面板的完整机制，请参阅 **[灵感 Agent 与 AI 协作专章](/ai/vertical-agent)**。

<div class="plugin-meta">
  <div class="plugin-meta-item"><span>插件 ID</span><code>clado.agent</code></div>
  <div class="plugin-meta-item"><span>默认形态</span><strong>常驻极简输入条 + 30s 呼吸分身胶囊群</strong></div>
  <div class="plugin-meta-item"><span>保护级别</span><strong>内置受保护（clado.*）</strong></div>
  <div class="plugin-meta-item"><span>详情与配置</span><strong>点击分身展开单人视角 · 内置全开放配置抽屉</strong></div>
</div>

<img src="/images/plugin-agent.png" alt="clado.agent 30% 晶透毛玻璃壳体与高可读自研下拉层" class="plugin-shot" />

---

## 一、壳体四级视觉层次（默认极简，拒绝刷屏）

1. **底部常驻极简输入条**：
   采用标准 30% 通透毛玻璃悬浮条，支持直接向当前激活分身输入指令、运行中随时插话纠偏（Steering），以及一键切换 `Plan（只读）/ Act（读写）`。
2. **上方「30 秒呼吸分身胶囊群」**：
   - **活跃态（`< 30s` 内有动作）**：自动放大舒展，仅显示 **`分身名字 + 一行实时短状态`**（如 `架构师 · 正在编辑画布…`）；若触发需确认的写入命令，胶囊上方轻巧浮出毛玻璃审批小气泡；
   - **静息态（`> 30s` 无动作）**：自动弹簧缩小，**仅展示分身名字**；鼠标移入时丝滑横向拉出预览；默认在工作区待命留存 `24 小时`。
3. **单人视角详情抽屉（按需点击展开）**：
   只有主动点击某个分身胶囊时，才向上展开该分身干净的单人对话面板（PC 端为圆角悬浮毛玻璃卡，移动端为留白圆角底部浮层），查看完整对话、折叠工具流、同伴消息与 `↺ 回退此轮` 按钮。
4. **高可读二级下拉与配置抽屉**：
   所有弹出的二级菜单（如人设切换）与 **[配置与调试面板](/ai/configuration-panel)** 均采用高可读磨砂底色（日间 `84%` / 夜间 `88%` + `blur(24px)`），彻底替代浏览器原生系统弹窗，确保多行提示词编辑与开关调节清晰锐利。

---

## 二、深入阅读 Agent 能力专章

- [1. Agent 总览与模型接入 →](/ai/vertical-agent)
- [2. 工作模式、读写分离与运行纠偏 →](/ai/modes-and-workflow)
- [3. 记忆体系、画布感知与缓存分段 →](/ai/memory-and-context)
- [4. 平级分身团队与子代理 →](/ai/peer-agents)
- [5. 工具总线、命令行与安全权限 →](/ai/tools-and-permissions)
- [6. 配置与调试面板指南 →](/ai/configuration-panel)
