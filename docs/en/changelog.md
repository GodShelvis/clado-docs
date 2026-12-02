# Changelog

## 0.6.0-beta.5 · SVG/HTML/Image Zoom, Dark Chain Dialog, Steer Persistence, Sub-Workspace Glass Cards & Free Multi-Role Workflow

- **Fixed SVG / HTML(UI) / Image Zoom & Dark-Mode Chain Dialog**:
  - Auto-injects `xmlns="http://www.w3.org/2000/svg"` when missing so SVGs always render and zoom cleanly; supports raw inline `<svg>` in Markdown;
  - Wraps standard Markdown images in `.zoomable.zimg` for full-screen Lens zoom; upgrades SVG/UI/HTML toolbars to document-level delegation so zooming works across Cards, Mindmap, Doc, and Chain views; adds a sandboxed **Preview & Zoom** modal for `svg`/`ui`/`html` code blocks inside the chat drawer;
  - Fixed the hardcoded white header on `.canvas-chain-bar` in dark mode and ensured SVG & workspace media render inside long-press chain dialogs.
- **Fixed Mid-Run `steer` Visibility & Persistence**: Persists `{ type: 'steer', text }` chronologically into `blocks` and streams a live `steer` event so mid-run nudges appear immediately in chat and survive refresh; restores draft input if the session is momentarily not steerable.
- **Removed Hardcoded "Design → Delivery" Pipeline UI**: Removed the top-right Deliver button, fixed dock handoff bar, and handoff modal; simplified canvas selection bar to neutral **Send to Current Session** so personas collaborate freely without forced workflows.
- **Liquid Glass Discovered Sub-Workspace Cards**: Replaced unstyled blue hyperlinks in empty parent directories with responsive Liquid Crystal Glass cards featuring folder icons, canvas counts, hover elevation, and light/dark theming.
- **Documentation Sync**: Fully synced built-in `README.md`, `skills/clado/SKILL.md`, and online docs (`clado-docs`) to `0.6.0-beta.5`.

## 0.6.0-beta.4 · Bottom-Integrated Card Presence, Rich Media SVG/UI/Video & Decoupled Platform Context

- **Multi-Role Spatial Card Presence (Scheme 1)**: Cards actively touched by roles display an integrated same-tone bottom status bar (`Role · Action`) with a `1px` feathered hairline and downward breathing glow, `2.8s` rotation when multiple roles touch one card, click-to-jump, and **runtime-driven auto-lease/auto-unlock** (guaranteed transition to configurable `0/10/15/30/60s` afterglow in `finally` + 30m watchdog).
- **Decoupled Personas & Auto-Injected Platform Docs**: Built-in and custom personas stay focused strictly on their domain craft; Clado automatically writes `~/.pi/agent/clado-context.md` (core always-injected guidance) and `~/.pi/agent/clado-reference.md` (full on-demand handbook), viewable, editable, and resettable in **Settings → Workspace & Platform Context**.
- **Rich-Media Rendering (`CladoBlockRegistry`)**: Added sanitized ```` ```svg ```` vector graphics with CSS/SMIL animations, sandboxed ```` ```ui ```` / ```` ```html-preview ```` prototypes (desktop/375px mobile toggle + source switch), one-click Preview on ```` ```html ````, and native `.mp4/.webm/.mov` & `.mp3/.wav/.m4a` players.
- **MRU Role Strip & Refined `1px` Pill Glow**: Role pills sort by running-first then most-recently-used, with refined downward `1px` hairline glows matching card aesthetics.

## 0.6.0-beta.3 · Zero-Freeze Streaming & Layout, Live Context Meter, Strict Acyclic DAG & Remote Safe Mode

- **Eliminated Streaming Memory Spikes & Canvas Freezes**: Fixed streaming Markdown half-heading allocation loop, refactored graph layout to strict $O(V + E)$ 3-color DFS + Kahn topological sort, and fixed `ResizeObserver`/`MutationObserver` leaks.
- **Live Context Meter, Runtime Controls & Official Models**: Added live token window percentage meter, thinking level (`off`–`max`), streaming transport, auto-compaction sliders, and updated official DeepSeek / Claude / GPT / Gemini model presets.
- **Strict Acyclic DAG, Zero-Flicker Hot Reload & `--remote` Mode**: Default-expanded links, back-edge cycle blocking, `/library/doc.json` in-place hot updates, Code & Git Diff drawer, native right-click linking, and `--remote` HTTPS/Token+Cookie authentication.

## 0.6.0-beta.2 · Resizable Drawer, Multiline Send Toggle, Session Management & Rich Markdown

- Added drag-to-resize edges on the Agent drawer (persisted to `localStorage`), auto-growing multiline composer (`Enter` newline / `Ctrl/⌘+Enter` send toggle), frosted multi-session switcher, safe stop preserving partial output, rich Markdown rendering, collapsible live tool traces, and bottom-pinned `ask_user` decision cards.

## 0.6.0-beta.1 · Pi 1.x SDK Core Refactor, Liquid Crystal Glass Workbench & Workspace Lobby

- Embedded `@earendil-works/pi-coding-agent` (removing ~7,000 lines of custom harness and blocking permission popups), unified 5-tab Settings Center writing directly to `~/.pi/agent/`, added Workspace Lobby with repo profiling & onboarding templates, and shipped pure Liquid Crystal Glass UI (zero emoji) with proportional mobile stage scaling.

## 0.5.5-beta.6 · 30% Crystal Frosted-Glass UI, Bespoke Persona Dropdown & New Brand Mark

- Upgraded built-in plugins to 30% crystal frosted glass, replaced native `<select>` popups, and launched the official VitePress documentation site.
