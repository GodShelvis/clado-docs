# `clado.agent` · Inspiration Agent

`clado.agent` is Clado's **native vertical AI engineering workbench**. Built around an Agent-First workflow, it uses an **Always-On Ambient Bar + Progressive Disclosure** interaction so your canvas stays unobstructed while live plugin/tool calls remain transparent at a glance.

<div class="plugin-meta">
  <div class="plugin-meta-item"><span>Plugin ID</span><code>clado.agent</code></div>
  <div class="plugin-meta-item"><span>Default Form</span><strong>Always-On Ambient Bottom Bar</strong></div>
  <div class="plugin-meta-item"><span>Protection</span><strong>Built-in Protected (clado.*)</strong></div>
  <div class="plugin-meta-item"><span>Minimized Form</span><strong>Floating Frosted-Glass Orb</strong></div>
</div>

<img src="/images/plugin-agent.png" alt="clado.agent 30% crystal frosted glass panel with bespoke readable Persona dropdown" class="plugin-shot" />

---

## 1. Three-State Progressive Disclosure

1. **Always-On Ambient Bar (Default)**: A slim 30% crystal-glass composer stays pinned at the bottom with a live **Plugin/Tool Call Chip** directly above it (e.g., `✓ acme.sticky · read #note-1 ↗`). Clicking any chip smoothly pans the camera to that target card or plugin instance.
2. **Progressive Reveal Expanded View**: Workflow tabs (`Design | QA | Diff Audit | Dispatch`), Persona selector, Follow-AI toggle, session history, and the full transcript stay tucked away during reading—fading in smoothly on hover/focus (desktop) or tap/swipe-up (mobile).
3. **Minimized Orb**: Collapses into a refined frosted-glass orb with an ambient status dot for pure full-screen reading or presentations.
4. **Active AI Bottom Aura**: Strictly while AI is streaming or mutating objects, a ≥80% wide feathered luminous glow breathes along the bottom edge.

---

## 2. Bespoke Frosted-Glass Persona & Executor Picker

Replaces native OS `<select>` popups with Clado's custom dropdown featuring role color dots, capability summaries, blue active checkmarks, and a high-legibility frosted backdrop (`84%` light / `88%` dark + `blur(24px)`).

---

## 3. Unified Tool-Call Timeline & `ask_user`

Every action invoked by Inspiration—whether built-in (`clado.docs`, `clado.canvas`) or external (Sticky Notes, Tunnel, Issue Trackers)—routes through the same unified tool bus and appears as an interactive chip in the timeline.

<img src="/images/agent-ask-user.png" alt="Inspiration Agent paused with an interactive ask_user decision card" class="plugin-shot-wide" />
