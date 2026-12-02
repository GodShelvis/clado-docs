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
    title: Pi 1.x Free Multi-Role Workbench
    details: Embedded @earendil-works/pi-coding-agent with zero blocking permission popups, free multi-role collaboration (no forced Design→Delivery pipeline), chronological mid-run steering, and ask_user decision cards.
  - icon: ✨
    title: Bottom-Integrated Card Presence
    details: Active roles glow gently along the card's bottom edge with a 1px feathered hairline, downward ambient aura, 2.8s multi-role rotation, runtime auto-unlock lease, and configurable afterglow.
  - icon: 🧩
    title: Decoupled Personas & Platform Context
    details: Personas focus purely on domain workflows. Clado auto-materializes ~/.pi/agent/clado-context.md & clado-reference.md and injects platform guidance into every role session automatically.
  - icon: 🔐
    title: Liquid Glass UI & Remote Safe Mode
    details: Pure Liquid Crystal Glass UI (Light & Dark, zero emoji), workspace lobby with auto-discovered sub-workspace cards, real-time context meter, resizable drawer, and --remote HTTPS/Token+Cookie mode.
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
