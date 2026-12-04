# Changelog

## 0.6.0-beta.10 · Workspace & Plugin Role Discovery, Strict Role Validation, Unified Plugin/Extension MCP in Peer Sessions, Per-Model Context Windows & Provider Controls

- **Workspace & Plugin-Package Role Discovery + 64K Schema Docs**: Automatically discovers role/agent definitions from installed Clado plugins & Pi packages (`agents/*.{md,json}`, `roles/*.{md,json}`, `clado-role.json`, `roles.json`) and workspace directories (`.clado/roles/`, `.clado/agents/`, `.pi/agents/`, `.claude/agents/`), while keeping `/prompts` strictly manual slash commands and `SKILL.md` strictly passive skills. Raised `systemPrompt` limit from 6,000 to **64,000 chars** and published full JSON & Markdown YAML frontmatter Schema documentation.
- **Strict `roleId` Validation**: Unknown `roleId` passed to `resolveRole`, session creation, `clado_session_open`, or `clado_session_send` now throws an explicit error listing all available roles instead of silently falling back to `architect`.
- **Unified Plugin & Extension MCP Loading Across Main & Peer Sessions + Full MCP Server List**: `buildMergedPiMcpConfig` merges plugin-bundled MCP (`clado-plugin.json#mcpServers`, `mcp.json`, `.mcp.json`), workspace `.mcp.json`, global `mcp.json`, and project `.pi/mcp.json` across both main and peer sessions. Settings → **MCP Services** now surfaces all sources including extension-registered (`runtime.mcpServers`) and live `mcp__*` tool chips with enable/disable and project override editing.
- **Env-Backed Provider Disable/Delete/Restore & Per-Model Context Windows**: Persists provider disabled/hidden state (`~/.pi/agent/clado-providers-state.json`) so env-backed presets like `Anthropic` (`ANTHROPIC_API_KEY`) can be cleanly disabled, deleted, and restored anytime; upgraded context window, max tokens, reasoning, and vision settings from provider-level to **per-model rows**.
- **Upgraded Settings & Code Editor Typography**: Replaced legacy fallback fonts with crisp `--clado-font-sans` and `--clado-font-mono` (`JetBrains Mono` / `Fira Code` / `Cascadia Code` / `SF Mono` / `Menlo` / `Consolas`).

## 0.6.0-beta.9 · 16-Directory Workbench Settings Center, Native Pi Hooks & Permissions Guard, Default Enter Send & Model Config Fix

- **Redesigned 5-Group · 16-Directory Settings Center**: Modularized into `plugins/agent/settings.js` with grouped sidebar navigation, live keyword search, and Global (`User`) vs Project (`Project`) scope switching across **General, Appearance, Providers (13+ presets, unlimited custom OpenAI/Anthropic-compatible providers, headers, live connectivity probe), Models & Runtime (allowlist, per-model thinking & compaction overrides, thinking budgets, retry & branch summary), Agents/Personas (per-agent model, thinking level, tool allow/deny lists, JSON import/export), Memory & Rules (global/project `AGENTS.md` + `.clado/rules/*.md`), Skills, Slash Commands, Lifecycle Hooks, Permissions & Safety, MCP Services (with 1-click import from Claude Code / Cursor / Codex), Plugins & Local Market, Automations, Archive & Sessions (Markdown/JSON export, snapshot rollback, batch cleanup), Projects & Workspaces, and Raw Config & Doctor Diagnostics**.
- **Native Pi 1.x Hooks Engine & Permissions Guard**: Built-in `clado-guard-hooks` extension wires `PreToolUse` (exit code `2` or JSON `deny` blocking), `PostToolUse`, `UserPromptSubmit`, `TurnStart`, `Stop`, `SessionStart`, `SessionEnd`, and `PreCompact` hooks (Shell / Webhook / Prompt + dry-run Test button), alongside 4 execution modes (`full-access`, `workspace-write`, `ask-before-write`, `read-only`), granular `Allow`/`Ask`/`Deny` tool rules, `defaultTools`, and `shellEnvExclude` secret filtering.
- **Restored `Enter` as Default Send Hotkey**: `Enter` sends (`Shift+Enter` newline) by default, with `Ctrl/⌘+Enter` available as an optional toggle.
- **Fixed `beta.8` Model Config Crash**: Fixed missing `localStreamSessionId` declaration causing `ReferenceError` on boot & provider save, awaited `SettingsManager.flush()` in `saveProviderConfig`, and raised quick model picker limit to 50.

## 0.6.0-beta.8 · Native Pi MCP & `/reload` Hot Reload, Dedicated MCP Settings, Live Local-Directory Plugin Market & Cross-Session Streaming

- **Native Pi 1.x MCP Loading, Warm Session Pool & `session.reload()` Hot Reload**: Wires Pi's built-in `mcp`, `codemode`, and `tool-search` extensions plus `session.bindExtensions()` so `mcp.json` servers and Pi extensions register real `mcp__*` tools across main sessions and subagents; automatically triggers native `session.reload()` on config/plugin changes; intercepts `/reload` natively (reporting connected tools instead of chatting) and preserves leading `/` for Pi extension/skill/prompt commands.
- **Dedicated MCP Settings Menu & Plugin Parameter Injection**: Adds a dedicated **MCP Services** tab with full Stdio/HTTP forms (`command`/`args`/`cwd`/`env`/`url`/`headers`/`timeout`/`exposure` defaulting to `direct`), raw `mcp.json` editor, live connected `mcp__*` tool status, and 1-click hot reload; adds dynamic `configuration.schema` forms for Clado plugins and custom `env` / `params` JSON injection for any plugin or Pi package.
- **Live Local-Directory Plugin Market**: Adds `/library/plugin-sources` and a visual local folder picker to register arbitrary local directories, live-scan (zero stale cache) Clado plugins, custom roles, Skills, Prompt commands, and Pi packages, and selectively install, resync, configure, or uninstall items.
- **Real-Time Cross-Session & Background Streaming**: Broadcasts incremental `agent.stream` SSE events and overlays live in-progress runs on `/meta` and `/sessions`, restoring live token-by-token streaming, mid-run `steer`, and `stop` controls when personas wake each other.

## 0.6.0-beta.7 · Removed Built-in "Memory Scribe" Preset (Platform-Neutral Scheduler)

- Removed the hardcoded built-in `MEMORY_SCRIBE_PRESET` / `auto_memory_scribe` preset and one-click Settings button so the core platform stays strictly neutral—providing only generic periodic scheduling (`onlyIfActive` zero-token skip) and 6-category system event subscriptions for users or dedicated future plugins to compose freely.

## 0.6.0-beta.6 · Multi-Session Collaboration & Progress Guard, Unified Event Bus & Scheduler, Card-Level Auto-Rebase, MCP Parity & Long-Chat Pagination

- **Smart Per-Canvas Card Presence Lifecycle**: Accumulates all cards touched during a turn with live action verbs (`Creating`/`Editing`/`Deleting`/`Linking`), switches to past-tense afterglow on turn finish/stop, arms the configurable fade countdown (default `30s`) strictly upon user interaction on **that specific canvas**, caps untouched afterglow at `30m`, and removes manual `×` dismiss buttons.
- **Full `/` Slash Commands & `@` Mentions**: Added local actions (`/new`, `/compact`, `/model`, `/rollback`, `/settings`), built-in scenario prompts (`/arch`, `/review`, `/test`, `/diff`, `/svg`, `/ui`), custom Pi prompts with `$1`/`$ARGUMENTS`, `/skill:<name>`, and keyboard-navigable `@` mentions for cards, docs, workspace files (`/library/workspace-files`), and roles.
- **Auto-Compaction Threshold Fix & Long-Conversation Pagination/Unloading**: Fixed context gauge cumulative fallback and oversized `keepRecentTokens` clamping plus post-turn fallback `session.compact()`; persisted unlimited messages per session in `.clado/sessions/<id>.messages.json`, loading the latest 30 initially, paging older history upward on scroll, and unloading oldest DOM nodes back to 40 when returning to the bottom (`> 60`).
- **Card-Level Auto-Rebase & Idempotency**: Concurrent writes to **disjoint cards** in the same document auto-rebase transparently (`rebased: true`), while same-card conflicts still enforce strict `409`; added optional `idempotencyKey` (5-min dedup cache) across write tools.
- **External `/mcp` Parity, Unified `--remote` Auth & External Presence**: Added `clado_sessions` and `clado_automations` parity tools to `/mcp`, enforced `--remote` Bearer/Query/Cookie auth on `/mcp`, and emitted automatic amber `外部 MCP` card presence on external MCP writes.
- **Multi-Session Peer Collaboration (Progress Guard) & Unified Event Bus / Workspace Scheduler**: Added `clado_session_list(sinceMinutes)`, `read`, `open`, `send` with progress-based anti-loop protection (resets on substantive tool calls, trips only after 3 consecutive no-progress bounces) and a **Stop All** (`abort_all`) switch; added 6-category 27-event bus + `.clado/automations.json` neutral scheduler (`onlyIfActive` zero-token skip, self-trigger exclusion, debounce coalescing, and global pause).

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
