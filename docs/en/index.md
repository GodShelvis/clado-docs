---
layout: home

hero:
  name: "Clado"
  text: "Plain Markdown as a Live Visual Canvas for AI Engineering"
  tagline: "One standard Markdown file renders simultaneously as a Cards Call-Graph, Mindmap Test Tree, and Linear Document. Powered by Pi 1.x SDK, free multi-role personas collaborate in real time with bottom-integrated card breathing, rich SVG/UI/media rendering, and zero hidden layout databases."
  image:
    light: /images/hero-visual-light.svg
    dark: /images/hero-visual-dark.svg
    alt: Clado conceptual visual with floating cards, semantic Tag anchors, and multi-role bottom breathing aura
  actions:
    - theme: brand
      text: Get Started →
      link: /en/guide/getting-started
    - theme: alt
      text: Pi 1.x Multi-Role Engine
      link: /en/ai/vertical-agent
    - theme: alt
      text: Live Spatial Presence
      link: /en/ai/live-collaboration

features:
  - icon: 🗂️
    title: Three Views, One Standard .md
    details: Switch seamlessly between Cards (strict acyclic DAG), Mindmap (hierarchy & test trees), and Document (linear reading) backed by plain .md files with zero hidden layout databases.
  - icon: 🎨
    title: Rich Media & Sandboxed UI Prototypes
    details: Render sanitized SVG (with CSS/SMIL animations), sandboxed interactive UI prototypes (ui/html-preview), zoomable Markdown images, and native video/audio players with full-screen lens zoom.
  - icon: 🤖
    title: Pi 1.x Multi-Session & Progress Guard
    details: Embedded @earendil-works/pi-coding-agent with full / slash commands & @ mentions, peer-to-peer session messaging with progress-based anti-loop protection, and long-chat pagination/unloading.
  - icon: ✨
    title: Smart Per-Canvas Card Presence & Auto-Rebase
    details: Active roles and external /mcp writes accumulate live card actions and fade 30s after you interact with that specific canvas (30m cap, zero × clutter); disjoint concurrent card edits auto-rebase transparently.
  - icon: 🧩
    title: Unified Event Bus & Workspace Scheduler
    details: 6-category 27-event system bus + neutral workspace scheduler (.clado/automations.json) with onlyIfActive zero-token skip, self-trigger exclusion, debounce coalescing, and decoupled platform docs.
  - icon: 🔐
    title: Liquid Glass UI & Unified --remote Auth
    details: Pure Liquid Crystal Glass UI (Light & Dark, zero emoji), accurate auto-compaction thresholds, full MCP parity (clado_sessions & clado_automations), and --remote Bearer/Token/Cookie auth across UI & /mcp.
---

<div class="vp-doc" style="max-width: 960px; margin: 48px auto 0; padding: 0 24px;">

## Try Clado in Three Commands

```bash
# 1. Install the latest v0.6 beta (Pi 1.x SDK, free multi-role workbench & rich-media canvas)
npm install -g cladogram@beta

# 2. Launch the Workspace Lobby, live canvas, and Streamable HTTP MCP server
clado start /path/to/your-project

# 3. Install the single-file AI Skill into your project (optional)
clado install /path/to/your-project --to zcode
```

Open `http://127.0.0.1:4317/` to inspect your live canvas, and point any Streamable HTTP MCP client to `http://127.0.0.1:4317/mcp`.

</div>
