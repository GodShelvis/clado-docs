# Changelog

## 0.6.1-beta.25 · Message recovery and proposal revisions

- Interrupted replies are marked as stopped so later messages can reach the team. Active replies continue streaming.
- Chat and inbox approvals check the referenced canvas before proceeding. You can still decline an outdated proposal and add a separate note in the inbox.
- Returning work stops affected tasks and prevents stale results from overwriting new assignments. The task board shows blocked dependencies. A card-level return also reopens tasks without a card assignment in the same proposal.
- Reconnect a moved or renamed card under Proposals and delivery. Preview and approve the revision to clear earlier change requests.
- Save team instructions repeatedly during wrap-up. Archiving asks for confirmation if experts are running, tasks are unfinished or proposals still need acceptance.

## 0.6.1-beta.24 · Proposal review, handoffs and workspace wrap-up

- Simple requests can finish directly. Open the task board to review an approved proposal, compare canvas revisions, check files and accept delivery or return selected parts. Saving a snapshot does not accept a proposal.
- Pause, resume or reassign a task. Reopening an upstream task blocks its dependents and preserves unrelated results. Chat entries link back to the proposal.
- New workspaces retain the team's original instructions. Experts receive a fresh identity when rejoining. Long messages arrive in batches and concurrent replies stay available for subsequent turns.
- Archive immediately or review notes first. Preview the destination before saving. Undo the last eligible transfer to workspace or project memory while the target is unchanged. Global sharing requires manual confirmation.
- Fixed concurrent compaction, matching keys across memory scopes, pagination of archived text and missing skill draft content.

## 0.6.1-beta.23 · Proposal approvals, inbox and memory undo

- Replies to ordinary questions in chat and the inbox no longer authorize execution. Proposals require explicit approval. Failed or mismatched submissions no longer fall back to sending a chat message.
- Replayed questions keep their existing inbox status across restarts. Stopping an expert clears pending questions.
- Undo checks for subsequent edits to protect newer work. Undo is disabled for legacy memory consolidations without a verifiable result revision.
- Re-adding the original text of an edited experience now creates a separately editable entry.

## 0.6.1-beta.22 · Full 4-Way QC Hardening (Windows Paths, Seamless SPA Switching, Chat Popover & Cards, Memory/Compaction, Super-Agent)

- **Windows Path & Seamless SPA Sub-Workspace Switching**: Unified `canonicalPathKey()` / `samePath()` / `contained()` across server, SSE, and storage layers; fixed Windows drive-letter casing causing HTTP 403 ("画布读取失败") and missing `.cladospace/doc` causing HTTP 500; hoisted TDZ declarations and removed 404 fetches in `library.js`; synchronized canvas/selection/delivery resets and plugin/SSE/chat rebinding inside `switchWorkspaceInPlace()`, eliminating false "选择协作团队" onboarding popups; wired all 4 Workbench panes to `clado:workspace-switched`.
- **Chat Popover, Select Dropdown, Activity Cards & Interjection**: Scoped `#cladoOptions` scroll dismissal so streaming chat auto-scroll never closes the model selector; added in-place `updateLive()` and `busyCount` guards in `members.js` so SSE/activity ticks never destroy the popover during model switches or long-press compaction; pointed long-press compact directly to `/library/agent/sessions`; persisted `acceptance` and `watchdog_alert` resolutions, added `@all`/multi-`@`/`Ctrl+Enter` interjection handling, debounced avatar click vs double-click Poke, and reset 15+ timers/caches on workspace switch.
- **Memory, Archive Proposals & Compaction**: Removed legacy split-brain `clado_runtime_memory` tool; synced `AGENTS.md` and `consensus.md` edits into warm sessions; added `force` mode to `selectSafeCompactionCut` and pure-text summary prompt for `skipMemoryExtraction`; guarded empty `consolidate` and honest `capacity_full` on delete-revert; wired `wm_cons_*`/`wm_mine_*` editing, consensus promotion, and team experience proposal persistence.
- **Super-Agent Runtime, Super Inbox & Unified Notifications**: Fixed Feishu `safeEqual` crash, `effects.js` sync-throw `inFlight` deadlock, and `scheduler.js` `waitForSlot` timeout slot leaks; hardened `worktree.js` Windows reserved names and `mandate.js` path boundaries; upgraded Super Inbox with question options/custom reply input, Watchdog guidance, ticket canvas navigation, and an External Event Sources / Webhook manager; fixed cross-workspace `ws:*:ask:*` notification dismissal and transient-first stack eviction.

## 0.6.1-beta.21 · Fix Model & Context Card Layout Collapse, Stay-Open Model Switch & UI CSS Collisions

- **Fix Model & Context Mini-Card Collapse**: Scoped legacy `.member-config` CSS rules with `:not(.clado-expert-card)` and locked avatar/body grid columns so the model `<select>` and long-press compact bar render at full readable width instead of being crushed into the 38px avatar column; added real Chrome CDP bounding-box layout assertions in E2E tests.
- **Stay-Open Model Switching & CSS Isolation**: Stopped click propagation from `#cladoOptions` so switching models keeps the Expert Mini-Card popover open; scoped floating `.clado-notify-card` toast styles under `.clado-notify-stack`; fixed sticky "全部" chip background transparency, Super Inbox diagnostic/mandate overflow bounds, and narrow-width Memory Triage wrapping.

## 0.6.1-beta.20 · Chat, Memory/Compaction, Seamless SPA Switching & Webhook Stability Fixes

- **Memory, Experience & Pure Compaction Fixes**: Fixed missing top-level `title/category/content` in `clado_memory` cards (fixing blank cards & 400 on Promote to Consensus) and missing `opId` (fixing 400 on Revert); fixed `extractJsonFromLlmText` top-level JSON array parsing for archive Experience Diff; wired `memory-triage.js` to both personal & consensus pools; added ordered write locks for shared memory metadata/revert logs; fixed orphaned `tool_use` compaction lockouts, `reactive_overflow` forced recovery without duplicate prompts, and removed remaining memory/experience write side effects from compaction.
- **Chat & Activity Card Reliability**: Fixed `applyMeta` resetting secondary rooms and added `workspaceEpoch` isolation in `switchWorkspace` to eliminate cross-workspace stream leaks; fixed historical proposal rejection (`approved: false`), synced `room.ask_user_answered` with Super Inbox, fixed `abortRunFromInbox` to call `bridge.cancel()`, fixed interrupt `finally` race via per-turn tokens, aligned compaction/handoff/task card fields, and hardened Expert Mini-Card long-press & live refresh.
- **SPA Workspace Switching, Super Inbox & Webhook Hardening**: Fixed `/library/workspace-bootstrap` 500 crash and `SuperInbox.onNavigate` relative `workspaceId`; preserved `externalSources` across restarts in `store.js`, added Slow Path `triggerId` dedup, Feishu token support, real `onAutoTicket` agent dispatch, observe-to-auto promotion, and `--remote` secret-gated webhook access; fixed Watchdog `budget_exceeded` re-firing and unified in-app notification muting.

## 0.6.1-beta.19 · Super-Agent End-to-End Polish, Seamless SPA Workspace Switching, Unified In-App Notifications & External Webhooks

- **Super-Agent Bus & Runtime Hardening**: Upgraded `store.js` to key-level Delta WAL (`__delta`) with bounded collection caps; fixed Watchdog `error_loop` resets on `tool_execution_start` and excluded read-only tools from `file_thrash`; forwarded immutable Mandates & `worktreePath` to subagents with symlink guards; wired large tool output spilling to `contextCache` for real `clado_recall`; fixed Super Inbox rejection (`approved: false`), real `stop_ticket`/`retry_ticket`, health red-light detection, relative `workspaceId` navigation, and expert mini-card live updates.
- **Seamless SPA Sub-Workspace Switching**: Added `GET /library/workspace-bootstrap` and in-place `switchWorkspaceInPlace` (`history.pushState`, `popstate`, SSE reconnect, and `CladoChatDock.switchWorkspace`), eliminating full-page reloads while preserving the Super Inbox drawer and notification stack.
- **Unified Global In-App Notifications**: Removed the duplicate settings card that corrupted sound preferences; unified global in-app notifications, chime, and trigger toggles in Appearance settings with automatic card dismissal upon approval anywhere.
- **External Event Sources & Webhook Connectors**: Added `src/runtime/sources.js` and `/library/runtime/sources` + `/library/runtime/webhook/:sourceId` supporting GitHub HMAC-SHA256, Feishu (`url_verification` & v2 messages), and generic JSON webhooks with safe `observe`-by-default ledger logging and `auto` ticket creation.

## 0.6.1-beta.18 · Super-Agent Session Bus, Global Super Inbox, Watchdog, Mandates & Chat Polish

- **Super-Agent Persistent Session Bus & Scheduler (RFC-009)**: Added zero-dependency `src/runtime/` foundation with atomic snapshot + JSONL WAL persistence, coalesced `Effects` queue, head-of-line ordered `Outbox`, `WorkerSlots` pool with reserved Human `Spare Slot`, burst input coalescing, and task/card subscription pass-through.
- **Global Super Inbox**: Added a quiet-by-default top-bar Super Inbox drawer aggregating cross-workspace approvals, questions, watchdog alerts, system health, Observe calibration ledger, and 8-stage live ticket tracking with in-place actions and natural-language Watchdog diagnostics.
- **Router Hard Isolation, Immutable Mandates & Watchdog**: Added pure-dispatch `routerMode` toggle (structurally blocking write/exec tools), immutable proposal-minted Mandates with pre-tool scope/budget enforcement, independent Watchdog loop detection, `off / observe / auto` autonomy gating, Git Worktree sandboxing, and `clado_recall` multi-hop retrieval.
- **Chat Header, Mini-Card & Tool Schema Polish**: Enabled drag-to-reorder persistence and active status pills on compact header avatars; redesigned Expert Mini-Cards into a horizontal 2-column layout (model + thinking on one row + live status); added a quick-hide `确认` button for staged memories; documented code-token `sourcePoint.text` and full `targetPoint` schemas across `clado_links`, `clado_create`, and MCP.

## 0.6.1-beta.17 · Unified Chat Activity Cards, Memory Tool, Pure Compaction, Specialist Classes & Expert Mini-Card Popover

- **Expert Mini-Card Model & Context Popover**: Redesigned the composer popover into per-expert mini-cards with stay-open model & thinking-level selectors; removed the separate compact button in favor of **long-pressing the context usage bar (650ms)** with live usage and cache hit rate tooltips; added a 4-section collapsible pending tray (Tasks, Questions, Proposals, Staged Memories) at the bottom.
- **Compact Single-Row Header & Persistent Activity Cards**: Condensed the group chat header to pixel avatars plus 4 action buttons; persisted Proposals, Questions, Memory updates, Task activity, Handoffs, and Acceptance cards directly in the chat stream for anytime historical approval; added non-blocking error banners and single-line compaction notices above the composer.
- **Workspace Memory Tool & Guardrails**: Added `clado_memory` with clean Markdown personal & consensus pools (50-item cap each, zero numeric IDs), 5 hard guardrails, 30-second optimistic revert/promote, cleaned up the staging panel, and added archive-time 5-item-capped Experience Diff proposals.
- **Deterministic Pure Context Compaction Engine**: Removed memory side effects from compaction; added Pre-Flight Gate, dynamic low watermark `max(45%, basePct + 20%)`, safe tool-boundary slicing (`minKeepTurns = 3`), and 3-tier anti-crash large-to-small summarization fallback.
- **Specialist Classes & Focused Canvas Mounting**: Built in 5 specialist classes (General, Planner, Builder, Reviewer, Researcher) with toolset & prompt presets, added `clado_focus_canvas` (up to 2 full canvas snapshots), and unified handoff packets with incremental read cursors.

## 0.6.1-beta.16 · Default Group Recipient & High-DPI Export

- Unaddressed group messages now route cleanly to the lead specialist.
- Markdown export renders SVG, Mermaid, HTML, and embedded web views to PNG inside ZIP archives; manual screenshots support 2x tiled rendering with an offline zoom viewer.

## 0.6.1-beta.15 · Full-screen previews, peer messages and review retries

- Full-screen web previews use the available viewport and zoom inside the page to keep text sharp.
- Assistants can continue working after messaging a busy teammate.
- Failed reviews retry after the next turn. Review requests during cooldown are deferred. Deduplication now checks for changes in numbers and negation.
- MCP reload checks each enabled direct server for registered tools.

## 0.6.1-beta.14 · Canvas zoom and duplicate notes

- Improved embedded page zoom and reduced repeated notes. Accepting a suggestion saves it to the current workspace by default.

## 0.6.1-beta.13 · Card connections and project lists

- Drag between card anchors to connect them. Automatic focus on edits is off by default. Improved initial page scaling and poke handling. Projects and workspaces can be hidden and restored.

## 0.6.1-beta.12 · Workspace notifications and review prompts

- Jump to the source workspace from a notification. Added 30-second experience prompts, directed interruptions and mid-turn compaction. Adjust several members’ models and reasoning effort without closing the panel.

## 0.6.1-beta.11 · Live Avatar Work States, Chat & Canvas Overhaul, 2D Spatial Guidance

- Added live pixel avatar work states (zero-emoji animated pixel expressions + ring accents) across the member strip and streaming message avatars so you can tell at a glance whether an assistant is thinking, speaking, running terminal, reading/writing canvas, reading/writing files, running tools, waiting for confirmation, or errored; fixed dead thinking state and inactive member-strip SVG keyframes.
- Hardened group chat concurrency and decisions: prevented mid-fence code splits on human interruption, enforced `seq` ordering and NDJSON/SSE race protection, preserved proposal/question input drafts and focus across streaming updates, restored pending questions on reload, synced `room.ask_user_answered` over SSE, unblocked waiting members when `@`-mentioned, fixed `@`/`#`/`/` shortcut popovers, stopped background meta refreshes from kicking users back to the primary room, protected code blocks from `@`/`#` pill substitution, and cleaned up concurrent aborts and pending cards on stop.
- Deep canvas & card fixes: lowered `#wires-ctrl` z-index below cards so hidden wires never hijack card clicks/selection, updated wire hover/select/drag in place (fixing first double-click reset and 60fps jank), restored `.focus-line` specificity, fixed `cladoBusBroadcast` `ReferenceError`, right-click stuck pan, touch pointer leak, wheel zoom SVG thrash, text-selection Lens trigger, `pendingOpen` race, `canvas.updated` SSE handling, live hot-patched doc sync in screenshots, multiline sticky editing, and removed remaining pictograph characters.
- Calibrated canvas spatial awareness and natural linking: `graphCheck` now reports 2D column layout profiles and aspect ratio with gentle tips for overly long snakes, tall stacks, standalone tail-links, and extreme prose walls; upgraded `clado-context` (v3) and `general-cards` template for natural semantic links and readable, working cards.

## 0.6.1-beta.10 · Workspace wrap-up and conversation order

- Review each expert's working notes before archiving. Edit, drag, or save several at once. Restore a workspace from Home.
- Browse retained experience and share copies across scopes. Global sharing requires explicit confirmation.
- Replies resume in a new message after interruptions. Interleaved experts speak in paragraphs. Questions and proposals stay with the relevant text.
- Choose reasoning effort per chat member and compression settings per model. Switch projects and workspaces separately, resize the task board and remove canvas links.

## 0.6.1-beta.9 · Group chat and task board

- Each expert streams into one message per turn. Compact answers stay where the question was asked, even after reopening the workspace. Quote cards use less space.
- Open the task board to review proposals and results. Create linked tasks from approved proposals and return to the original decision.
- Search saved experience by owner. Skill labels and model context controls are simpler. Expert experience collection defaults to on and respects explicit opt-outs.
- The workbench matches the chat background and responds more smoothly to drag and resize.

## 0.6.1-beta.8 · Chat & Toolchain Fixes, Manual Wire Editing, Dot-Only Cursor Glow

- Fixed `clado_poke` registration, `canvas.focus` events, duplicate streaming deltas, `@` mentions inside code, ask_user hijacking, permission gaps, and disabled tools leaking into model schemas.
- MCP and skills inherit by default; room temporary grants are a union; added `clado_rename` and `clado_delete`.
- New default "General Cards" template; other built-in templates cleaned of emoji with semantic tags; platform context auto-upgrades with local override support.
- Assistants now perceive view mode, selected cards, sticky notes, panel slots and the template catalog; `#[title with spaces]` refs; Quote/Ask-assistant actions on cards, stickies and workbench; new-message pill and message-to-task.
- Manual wire adjustment: drag handles, curve/orthogonal/straight modes, double-click to reset.
- Canvas cursor glow now only lights up the background dots, with no flashlight overlay.

## 0.6.1-beta.7 · 200K+ Unified Two-Stage Compaction, Dual-Pool Staging Memory & Memory Triage Panel

- Replaced legacy Pi compaction with a unified Two-Stage Compaction Engine built for 200K+ context models: Stage 1 performs zero-LLM micro-compaction of bulky older tool results (`read` keeps head/tail excerpts, `bash`/`grep` archive to stubs), and Stage 2 silently archives older turns under 200K+ soft ceilings (Compact 80K / Balanced 110K / Extended 160K, keeping 6 recent rounds by default). Manual compaction now runs the same engine and hot-splices active warm sessions.
- Introduced a Dual-Pool Memory architecture (Persistent Pool + Runtime Staging Pool): durable long-term memory stays read-only and frozen in the prompt prefix during active work so KV Cache hit rates stay intact across automatic distillations and multi-member switches, while newly extracted insights stage into `runtime-staging.json` and append at the conversation tail via Delta updates.
- Added the Light & Dark **Memory Triage Panel** accessible from the Chat Context Popover, Settings → Experience Library, Workbench Workspace Settings, and the post-acceptance bar: drag-and-drop or one-click assign runtime notes into Current Space Memory, Project Shared Memory, Global Experience, any Expert's personal pool, or Discard, with inline editing, one-click AI auto-classification, and Undo.
- Upgraded multi-agent context fidelity and eliminated user-facing internal jargon (`L0/L1/L2a/L2b/L4`): 200K tiered room increments keep recent/targeted messages up to 3,000 chars with canvas/file artifact trails, Poke handoffs carry task notes and delegator excerpts, task completion triggers decoupled async experience reviews, and inherited subagents carry space/runtime memory plus 8 high-fidelity parent turns.

## 0.6.1-beta.6 · Fast bundled loading, Win/Mac hardening and proposal/question notifications

- Static studio CSS and JS are bundled into content-hashed immutable assets with Gzip and ETag/304 caching, cutting initial requests and speeding up warm reloads to ~260ms. Workbench Git diff inspection now runs asynchronously in parallel without blocking the server.
- Hooks, permissions, and room message logs use mtime+size validated RAM caches with immediate invalidation on disk edits, eliminating redundant per-turn `SettingsManager` setup. Streaming Markdown uses frozen-prefix incremental patching for smooth 60fps long replies without disrupting text selection, and the canvas pointer glow runs on an independent GPU `translate3d` layer.
- Added Studio-styled floating in-page notification cards, OS desktop notifications, tab title unread counts, and subtle chimes covering execution proposals (with steps, acceptance criteria, and one-click Approve & Run), expert questions with quick options, experience proposals, and completed replies—synced bidirectionally with chat and configurable under Settings → General → Messages & Desktop Notifications.
- Hardened Windows local terminal sessions (`chcp 65001`, `\r\n`, `charset=utf-8` JSON parsing, `400` on malformed payloads) and Windows drive-letter root path checks. Harmonized dark Settings segmented controls, softened dark canvas dots, fixed desktop Workbench Refresh button wrapping, and fixed 390px mobile empty-state team cards and composer placeholder clipping.

## 0.6.1-beta.5 · Chat, canvas and settings refinements

- Chat now marks the lead with a crown. Hover over a member to see the model, context use and activity. Questions and proposals wait for a decision without a timer.
- A single dot grid sits behind the canvas. Plugin backgrounds replace it. Card content, editor avatars, diagrams, code blocks and corner controls share updated spacing.
- Full-screen settings have separate profile and detail panes for teams and experts. Search skills, tools, templates and experience from their libraries. Plugins show a count of declared configuration fields.
- The file viewer adds tabs, filtering and line wrapping. Diff supports unified and side-by-side views. Windows loads a locally served, subsetted Chinese variable font.

## 0.6.1-beta.4 · Optional plugin dependencies and chat fix

- Review missing Clado plugins, versions, sources and permissions. Install them together or install only the selected plugin. Existing plugins are left in place.
- Both manifest versions support `dependencies` with plugin IDs or version ranges. The CLI accepts `--with-dependencies`.
- Chat shows tool activity and live output immediately. The reply bubble appears when the first visible text arrives.

## 0.6.1-beta.3 · Command execution and mobile split view

- Reduced repeated plugin validation between tool calls. Changes to configuration still go through validation.
- Chat previews recent Bash output while a command runs, including for delegated experts. Streaming updates redraw less of the conversation.
- Improved large directory browsing, canvas connection updates and background polling.
- Reopen chat at the lower right. On portrait phones, drag the lower panel to resize it. Collapse it to switch canvases or open the workbench.

## 0.6.1-beta.2 · Collaboration and plugin fixes

- New workspaces are selected automatically. Home marks recent selections and shows progress while matching existing experts. Switch workspaces from the top-left menu.
- Chat opens at the lower right, expands to half the canvas and accepts file drops. Updated Windows font fallbacks and full-screen settings.
- Fixed built-in preset switches. Assign skills and tools per expert and manage templates per team. Use the bundled skill creator and control autonomous and timed calls separately.
- Configure infinite context per model. Share an entry with a chosen scope. Only manual confirmation makes it global.
- Fixed missing plugin role files and scripts, v1 installation status and command hook access to the package directory, configuration and prompt.

## 0.6.1-beta.1 · Redesigned workspace

- Choose a project, workspace and team on the home screen. Review the lineup, adjust roles and choose a lead before sending the first message. Reopen a workspace directly to resume its conversation.
- The canvas, mind map and document now share a full-screen area. Resize the floating chat, search loaded messages and check model and context usage per member. Mind map connectors stay aligned when zooming.
- The workbench brings together project files, diffs, execution history, tasks and workspace settings. Project knowledge is shared across workspaces, while each workspace controls its own memory and permissions.
- Global settings separate models, experts, teams, skills and connectors. Skills can run on demand, at an interval, after a number of turns or on an event.
- The terminal is read-only by default. For trusted local projects, set `CLADO_LOCAL_TERMINAL=1` before startup to run shell commands as the current user. Remote mode does not support shell access.

From the 0.6.1 series until 0.7.0, updates will be limited to bug fixes.

## 0.6.0-beta.30 · Canvas connection fix

- Edges follow moving cards when the chat panel or window changes width. This version includes all Beta.29 changes.

## 0.6.0-beta.29 · Group approvals, acceptance and plugin fixes

- Keep proposal replies in the current workspace when a parent project is unavailable or a legacy layout prevents sharing. Expired questions no longer intercept subsequent messages. Failed approvals are never replayed.
- Accepting a delivery collapses chat. Reopen it to read history or request a change to resume input. This UI behavior does not stop running tasks or automation.
- Find project switching, workspaces, themes, exports and settings in the workspace menu. Archive or restore workspaces from Home. Files remain in place and a task summary is recorded locally. Group archive controls now have text labels.
- Refined dark chat surfaces, initials, transitions, task filters and memory activity indicators. Settings show the current project and workspace, with scope labels for project skills and scheduled rules.
- Compact plugin grids, fewer scans during installation and removal, and corrected source management. Directory imports skip unrelated build files while enforcing manifest, path and permission checks.

## 0.6.0-beta.28 · Multiple projects, experience review and selection export

- Run `clado start ./alpha ./beta` to open local projects on separate ports with independent MCP endpoints. Returning to a project in the same tab can restore the last workspace and canvas.
- During memory compaction, Clado can compare recent observations for the same expert in the same group. Similar records share a recall slot. Conflicting records cannot be promoted until reviewed. Inspect the evidence or unlink a pair in the knowledge view.
- With a compatible plugin installed, right-click a card to open an interactive view. The view can read only that card and its descendants. Closing it leaves the Markdown intact.
- Export selected nodes and their descendants as Markdown or offline HTML, or switch back to the full canvas. Edit the heading outline and save it as a project template.
- Choose files mentioned in completed tasks from the current group. Clado calculates file hashes when you confirm acceptance.

## 0.6.0-beta.27 · Plan approval, work memory and canvas delivery

- Group leads can propose steps and acceptance criteria. Reviewers can attach files and test reports, with a new review requested when files change.
- Export the current canvas as Markdown or a single HTML file from the workspace toolbar. Review the source and embedded local images before sharing. External links still require a connection. Interactive plugins fall back to document content.
- Inspect task outcomes, recall history and expert rule changes. Review private instructions before sharing a full team package.
- Configure plugins, open contextual views on demand, style canvases and roll back compatible local updates.
- Back up project and space memory directories before upgrading. When an existing v1 ledger first splits into pages, Clado keeps decisions-v1.backup.json. Older clients cannot read the new index directly.

## 0.6.0-beta.26 · Group chat, canvas and long-term memory

- Dock, resize, float or collapse chat. The goal and delivery controls float over the desktop canvas. Review records track the canvas revision and flag changes for another review.
- Filtering by member only changes the history view. Messages go to the group lead by default. Use @ to address members. New drafts ask the team to discuss the plan and acceptance criteria before acting.
- Search the wider settings view with Ctrl / ⌘ + K. Jump to the marketplace, skills, commands, hooks, templates and archives. Closing settings submits pending edits.
- Plugin forms support multiple selections, JSON validation, conditional fields and password replacement. The settings form and sandbox no longer receive marked private values. Update plugins that relied on them. Protect the local configuration files, which still store these values.
- Long shared memories use a bounded selection and keyword recall alongside pinned instructions. Failed archiving leaves the original entry intact.

## 0.6.0-beta.25 · Start with a goal

- Connect a model on first use. Existing spaces remain accessible. Pause the welcome animation or use the system reduced-motion preference.
- Describe a goal, review suggested roles and the lead, or choose an existing team. A single expert can handle simple work. The web development example is optional.
- New goal-based spaces open with a Markdown brief, team responsibilities and an unchecked delivery checklist. Review the draft in group chat before sending it. Desktop chat leaves room for the canvas.
- Creating a goal-based space cannot overwrite an existing space. Existing documents, rooms and the original creation API remain compatible.

## 0.6.0-beta.24 · Pixel-Faithful Studio v2 Blueprint Alignment (Centered 800px Settings, Compact Horizontal Segmented Controls, Pill Toggle Switches, Experience Banner Button Fix & Lobby/Empty-State Polish)

- **Settings Center Aligned Pixel-for-Pixel to Studio v2 Blueprint**: Unified cobalt `#2563eb` brand tokens and deep obsidian `#0c1018` / `#121722` dark surfaces; porcelain `#f4f6fb` sidebar with elevated pure-white active nav items, unified top-bar (`Official Logo + Settings + Back to Canvas`), and a clean bottom-separated `Developer Options` item; centered 800px content column with flush-left compact sub-pills; rebuilt `Appearance & Fonts` into single-line horizontal rows with right-aligned segmented controls; upgraded `Memory & Experience` checkboxes to sleek pill toggle switches with a dedicated status + manual organize row and 3-block summary rows.
- **Chat Dock Experience Banner & Cobalt Active Accents**: Fixed broken button class typo on the 60-second Experience Confirmation Banner so `稍后处理` (crisp porcelain) and `采纳经验` (solid cobalt `#2563eb`) render cleanly in both light and dark modes; upgraded active group-chat filter pills and circular send button to solid cobalt `#2563eb`.
- **Lobby & Empty-State Polish**: Softened the top model onboarding banner border, added the `3 秒上手` badge and dot-grid miniature card preview backdrop, elevated Lobby primary CTAs to solid cobalt buttons, and added responsive right padding on wide screens so the empty-state team picker never clips behind the open Chat Dock.

## 0.6.0-beta.23 · Authentic Clado Logo Restored, Deeper Dark Canvas & Softer Dot Grid, Windows ClearType Font Calibration & Local Custom Font Slot, 3-Second Lobby Quick-Start, Humanized Default-On Infinite Memory & 8-Section Zero-Modal Settings

- **Authentic Official Clado Logo + Deeper Dark Canvas & Subtler Dot Grid**: Restored the official Clado SVG brand logo consistently across the Lobby, top-left canvas pill, and Settings sidebar; deepened dark canvas background from `#0b0e14` to `#05070b` (`#11151e` surfaces) and softened canvas dot opacity to `0.055` (light) / `0.042` (dark) for calmer extended reading.
- **Windows ClearType Typography Calibration & Local Custom Font Slot (`~/.clado/agent/fonts/`)**: Added `fontFamily` persistence (`auto | misans | harmony | lxgw | yahei | custom:<file>`) with Windows ClearType weight/spacing calibration (`font-weight <= 600`); added safe read-only `GET /library/fonts` and `GET /library/fonts/<file>` endpoints (with strict path-traversal and `realpathSync` symlink guards) so `.woff2 / .ttf / .otf` files placed in `~/.clado/agent/fonts/` hot-inject `@font-face` into both host and canvas iframe.
- **3-Second Lobby Quick-Start Card**: Added a zero-emoji goal-first starter card with 4 universal presets and a miniature 3-card preview inside `#clado-lobby`, launching the pre-filled Space creation modal in one click.
- **Humanized Default-On Infinite Context (Zero Percentage Anxiety)**: Enabled `tieredMemoryEnabled` by default; when ON, the chat composer pill hides anxiety-inducing token percentages in favor of a calm circular green dot (`持续记忆中`) or pulsing blue dot (`正在整理早期对话`), revealing `剩余空间 XX%` only when explicitly disabled; clicking the pill opens a 100% solid opaque popover with an instant toggle, memory management shortcut, and manual organize action.
- **Richer 8-Section Zero-Modal Settings Center (`tab-mcp.js` extracted)**: Expanded Settings into 3 everyday groups (`Appearance & Fonts`, `AI Models`; `Assistants & Teams`, `Memory & Experience`; `Plugins & Market`, `MCP & Skills`, `Safety & Automation`) plus bottom-separated `Developer Options`, with `tab-mcp.js` extracted into its own module and `Memory & Experience` rewritten in plain human language with technical watermarks tucked inside a collapsible advanced disclosure.

## 0.6.0-beta.22 · Modular v5 Settings Center (Zero Modals, Solid Opaque Surfaces, Auto-Save & Dedicated Developer Options), Soft Rounded Global Typography & 4-Tier Font Scale, Glass Chat Dock Polish, 60s Experience Confirmation Banner, Plugin `${config.*}` Interpolation, Immediate Steer Soft-Interrupt, Workbench Task Board & Zero-Stall Streaming

- **Consumer-Friendly Modular Settings Center v5**: Split the monolithic 5,330-line `plugins/agent/settings.js` into a thin shell, dedicated `settings.css`, and 8 focused submodules under `plugins/agent/settings/`; reorganized navigation into 6 everyday tabs (`Appearance & Habits`, `AI Models`, `Team & Assistants`, `Memory & Experience`, `Plugins & Tools`, `Safety & Alerts`) plus bottom-separated `Developer Options`; replaced nested modals with solid opaque downward inline drawers and instant auto-save; unified Clado plugins and Pi native extensions under **Plugins** (`Sandbox Safe` vs `Native Elevated` badges) with `${config.<key>}` external variable interpolation into bundled MCP servers, visual STDIO/HTTP/SSE MCP forms, on-demand provider presets, and per-model context/vision/secondary-vision controls.
- **Global Soft Rounded Typography & Floating Glass Chat Dock Polish**: Added `Soft Rounded` / `Classic Crisp` font styles and 4-tier global font scaling (`13px / 14px / 15.5px / 17px`) persisted in `clado-runtime.json` and synced across host, chat, settings, and canvas iframe; preserved the translucent frosted glass outer dock shell while elevating inner message bubbles, tool traces, live progress popovers, right-click menus, and Ask-User cards to crisp solid porcelain surfaces (no left vertical stripes, strictly circular non-shrinking status dots).
- **Automatic Expert Experience Loop & 60s Chat Confirmation Banner**: Added lightweight background experience review for opt-in experts (5-minute cooldown; triggers on explicit preference/correction cues or every 6 turns) unified with infinite-context compaction and manual review via SSE `expert.proposals`; renders a harmonized 60-second confirmation banner above the chat composer (`Accept` writes to `learnedRules[]` with rollbackable snapshot; `Later` or 60s timeout quietly parks proposals in Settings -> Memory & Experience).
- **Immediate Mid-Turn Steer Soft-Interrupt, Workbench Task Board & Zero-Stall Streaming**: Fixed mid-turn user interjections being delayed or dropped by soft-aborting in-flight pure-text streams without error bubbles and draining `pendingSteers` cleanly; added the built-in Workbench `tasks` board with poke-to-task jump; eliminated 5–10s long-chat streaming stalls via O(1) `roomLatestSeqCache`, incremental DOM delta patching, 24ms coalesced `room.delta` events, and unbuffered NDJSON streaming.

## 0.6.0-beta.21 · Simplified Settings Center & 3-Tier Config Schema, Upgraded Plugin Forms & 7-Type Provenance Delete Guard, Strict `.cladospace` Discovery & Tiered Memory / Async Infinite Context

- **Strict `.cladospace`-Only Space Discovery**: `discoverWorkspaces` now only scans child directories containing `.cladospace/space.json` or `.cladospace/doc`, preventing child `.clado/` folders from being falsely discovered as Spaces.
- **3-Tier Config Schema + Simplified Settings + Top-Right Config & Schema Shortcuts**: Added a unified schema catalog (`src/config/config-schema.js`) covering Global (`~/.clado/agent`), Workspace (`.clado`), Space (`.cladospace/space.json`), and Plugins; upgraded Settings to a 3-scope selector (Space scope focuses purely on canvas, team binding, space memory, and infinite context), added top-right **Config File** and **Schema Reference** drawers on every tab, folded low-frequency knobs, and moved Pi Extensions into a secondary **Developer Extensions (Pi)** tab.
- **Upgraded Plugin Config Forms + 7-Type Plugin Provenance & Delete Protection**: Fixed `x-widget: 'model'` reading missing `availableModels` (now uses `meta.configuredModels`) and added `presets`, `group`, and `array` widgets; tagged all 7 plugin-contributed types (skills, commands, templates, personas, MCP, workflows, hooks) with clickable `From plugin: <name>` badges and enforced frontend + backend delete protection.
- **Tiered Shared Memory & Async Snapshot-and-Splice Infinite Context (`REQ-007`)**: Added Workspace (`L2a`), Space (`L2b`), and L4 Cold Archive (`archive.jsonl` + offline `clado_memory_recall` tool) with immutable human-locked sections and 4-primitive incremental updates (`ADD`/`UPDATE`/`INVALIDATE`/`NOOP`); lexicographically sorted tool declarations + stable `L0 → L1 → L2a → L2b` prefix for high KV Cache hit rates; Single-Flight background Snapshot & Splice compaction preserves uninterrupted foreground turns and batches >4KB `tool_result` masking & <=800-token canvas skeleton snapshots strictly at compaction boundaries; added monochrome budget bar, shared memory editors, and non-blocking soft guardrails for expert prompts and rules.

## 0.6.0-beta.20 · Strict Timeline Bubble Splitting, Composer-Top Live Progress Popover, Right-Click Quote, Guaranteed Error Reply Bubbles, Unified "Poke" Wakeup Loop & Card Wire-Crossing Fix

- **Strict Timeline Bubble Splitting**: When another member or user posts in the room while Member A is mid-turn (streaming or running tools), Member A automatically finalizes its first bubble and opens a fresh bubble strictly below the interrupting message, keeping **All** and **Single-Member** timelines consistent.
- **Cleaner Message Header + Right-Click Quote**: Rearranged agent bubble headers to `[● Member Name  Time]` on the left and a single collapsed `[Thinking · N Tools ▾]` trace pill on the far right; removed inline Reply buttons from message rows in favor of a right-click context menu (`Quote` / `Copy`).
- **Composer-Top Live Progress Popover + Guaranteed Error Bubbles**: Moved the active-member strip inside the top of `.clado-composer` (2-section panel layout); clicking any active member chip opens an upward popover showing ONLY that member's current-turn collapsible thinking and tool calls (with Workbench inspector link & Stop). Provider/model failures now always persist and render a visible error reply bubble with failure details and one-click Retry.
- **Unified "Poke" Wakeup Loop (`REQ-008a` + Group Chat UI)**: Introduced the unified `pokeMember()` primitive with 4 built-in guardrails (auto-chain depth cap of 6, busy-member coalescing into 1 wakeup, idempotent dedupe, and user stop-generation circuit breaker), fixing `assignedByMemberId` overwrite on task updates, adding `review` status with forgot-to-mark-done auto-poke safety net, `clado_poke` tool, `actionType: 'poke'` automations, and subtle centered grey WeChat-style poke lines + double-click/context-menu poke in group chat.
- **Card Layout Wire-Crossing Fix & Runtime Optimizations (PR #1 / #2)**: Fixed right-column port ordering inversion (`B/C/D → D/C/B`) that caused crossed wires in Cards view; normalized permission `ask` prompts through `ask_user` and eliminated redundant post-commit snapshot scans.

## 0.6.0-beta.19 · Hotfix for Multi-Card Wire Canvas Crash & Space `ui-state` Path Split, End-to-End Plugin Contributes & Live Hot-Reload, Inline Script Panel CSP & 5 Stability/UX Fixes

- **P0 Fix · Multi-Card + Wire Canvas Crash (`drawWires`)**: Fixed `drawWires()` reading `canvasRecords` before `canvas-focus.js` initialized it after `build()`, which caused canvases with links to stall on loading; added defensive guards in `library-canvas.js` and a permanent real-Chrome E2E test rendering a 2-card + 1-wire canvas.
- **P0 Fix · Panel RPC & UI-State `withWs is not defined`**: Replaced all 4 `withWs(...)` references in `library.js` with `withWorkspace(...)`, restoring `panelChannel.request`/`callMcp` and UI-state hydration/writes.
- **P0 Fix · Space `/library/ui-state` Storage Split**: Switched `/library/ui-state` to prefer `target.ctx?.state`, aligning HTTP and `clado_ui_state` tool writes inside `.cladospace/ui-state/` without creating stray `.clado/` dirs in Spaces.
- **End-to-End Plugin Contributes + Inline Script CSP + Live Hot-Reload**: Connected `contributes.mcp`, `contributes.personas`, `contributes.panels`, `contributes.mounts`, `contributes.workflows`, plus plugin `templates/`, `skills/`, and `prompts/`/`commands/` end-to-end with automatic Global/Workspace → Space inheritance; added `'unsafe-inline'` to sandboxed plugin `script-src` CSP; broadcast SSE `plugins.updated` on install/uninstall so Workbench tabs hot-reload without refreshing the page.
- **5 Stability & UX Fixes**: Added process-level `unhandledRejection`/`uncaughtException` guards; raised symbol walk depth to 14 with `File.java:42` routing and line jump; fixed lobby search rebuilding DOM mid-IME composition; respected empty `workflows`/`roles` arrays when all official presets are disabled.

## 0.6.0-beta.18 · Card UI Slots v2 & Persistent Canvas Bus, Workbench Panel Slots v2, Real-Time In-Card Streaming, 4-Group Settings & Template Library, Portable Expert Evolution, AI Team Generator & 5 UX Fixes

- **Card UI Slots v2 & Persistent Canvas Bus (`window.clado` / `window.host` + `clado_ui_state`)**:
  - Sandboxed ` ```ui ` blocks now expose `window.clado` (`window.host`): persistent shared state (`state.get/set/patch/on` backed by `.cladospace/ui-state/<file>.json` with graceful in-memory fallback in offline HTML), cross-card events (`emit/on`), live context (`context`/`onContext`), auto-sizing (`setHeight(px)` up to 2400px), `focusCard(path)`, animated `pulseEdge(from, to)`, `openCode(ref)`, and `askExpert(msg)`.
  - Added chromeless ` ```ui { chrome: false } ` mode and live theme variable syncing without reloading iframe state; added the `clado_ui_state` Agent tool and `/library/ui-state` HTTP/SSE endpoints for real-time Agent ↔ Canvas widget state sync.
- **Workbench Panel Slots v2 (`contributes.panels` + `clado_panel_open`)**:
  - Plugins can now declare `contributes.panels` in `clado-plugin.json` to mount full-pane `iframe` or custom DOM tabs directly inside the Workbench alongside `files`/`diff`/`inspector`, with host-origin CSP `connect-src` and a unified `window.CladoPanelSlots.channel` / `clado-panel:rpc` bridge to backend HTTP, `/mcp`, Canvas Bus, and Chat Agents.
  - Added the `clado_panel_open` Agent tool so AI Agents can open and focus specific Workbench tabs; enlarged default Workbench size (`680×660`) and fixed drag/resize freezing over `#canvas` via `setPointerCapture` and drag-time iframe pointer-events isolation.
- **Real-Time Word-by-Word In-Card Streaming**: Streams incremental `toolcall_delta` JSON updates at 55ms cadence across `clado_create`/`clado_update`/`clado_nodes`/`clado_documents`, rendering live typewriter text directly inside target canvas cards.
- **4-Group Settings Center, Template Library CRUD & Portable Opt-in Expert Evolution**:
  - Reordered Settings navigation into **Workspace & System (`General & Appearance` → `Workspaces & Spaces`) → Model Foundation (`Providers & Models`) → Teams & Experts (`Teams & Presets` → `Experts & Rules`) → Capabilities (`Templates` → `Skills & Commands` → `MCP` → `Plugins` → `Hooks & Permissions`)**.
  - Added full **Template Library** CRUD (`defaultView`, `growthStyle`, `headingRoles`, `recommendedBlocks`, `hard_constraints`, `soft_constraints`, `starter`) plus per-expert template allow/deny bindings.
  - Added opt-in **Expert Evolution** (OFF by default): private `learnedRules[]` stay attached to the individual Expert across Teams and Projects (workspace experts can be promoted to Global in one click with all earned experience), while frozen core `systemPrompt` is never overwritten; supports incremental transcript review with configurable lightweight models, Diff + evidence approval, one-click extraction to shared Skills, manual rules, and versioned rollback.
- **First-Run Model Onboarding & Domain-Agnostic AI Team Generator**: Homepage highlights "Step 1: Configure a Model" when no models exist; New Space modal adds **AI Workflow Team Generator** that designs 2–4 domain-appropriate experts + lead from any natural-language workflow (operations, writing, product, research, personal workflows, or engineering) with inline preview/editing before saving.
- **5 High-Impact UI & Interaction Fixes**: Unified cross-platform Windows/macOS sans & mono font stacks (`Segoe UI`, `Microsoft YaHei UI`, `Cascadia Mono`, `Consolas`); fixed missing `.clado-user-wrap` alignment causing user bubbles to jump and refined light/dark bubble colors; made the live chat activity strip/chip truly transparent; fixed chat stream auto-scroll yanking users back to the bottom while reading earlier messages.

## 0.6.0-beta.17 · Unified Domain Model (Workspace / Space / Team / Expert / Group), 3-Tier Directory Isolation (`~/.clado/agent`, `.clado`, `.cladospace`), 5-Layer Settings & Per-Expert Capabilities, Windows Folder Picker Fix & Zero Duplicate Team Prompt

- **Unified Domain Language & Guided Space Creation**: Standardized terminology across UI, Settings Center, and docs around **Workspace → Space → Team → Expert → Group**. The New Space modal now includes inline **+ New Team** and **+ New Expert** builders (with prompt & responsibility boundaries) alongside instant reuse of existing Teams.
- **Clean 3-Tier Directory Isolation (Zero `.pi` Conflict)**: Moved Clado's global config directory to `~/.clado/agent/` with one-time read-only migration from legacy `~/.pi/agent/` (never mutates external `.pi`); consolidated all Workspace config writes into `<workspace>/.clado/`; isolated Spaces into `<space>/.cladospace/` (`space.json`, `doc/`, `sessions/`). Running `clado start <space-dir>` automatically detects `.cladospace/`, mounts the parent Workspace, and opens `/?workspace=<spaceId>` directly (backward-compatible with legacy `.clado/workspace.json`).
- **Fixed Windows Folder Picker & Eliminated Duplicate Team Prompt**: Removed the `.NET Core`-only `UseDescriptionForTitle` property that crashed PowerShell 5.1 / .NET 4.8 and added UTF-8 output encoding + topmost owner activation so Windows `FolderBrowserDialog` opens reliably. Creating a Space with a chosen Team now initializes `room_main` immediately and propagates `teamId` to the browser so Spaces open straight to collaboration without re-prompting.
- **5-Layer Settings Center & Per-Expert Capability Assembly**: Reorganized Settings navigation into **Model Foundation → Capabilities (Skills & Commands / MCP / Plugins / Hooks & Permissions) → Experts → Teams → Workspace & System**. Experts default-inherit all global/workspace capabilities and support per-expert allowlist/denylist trimming for tools, skills, commands, MCP servers, plugins, plus exclusive lifecycle hooks wired directly into the Pi runtime.

## 0.6.0-beta.16 · Fixed `escapeHtml` Boot Crash & Settings Button, Cross-Platform Sub-Workspace Path Guard, Native OS Folder Picker, Empty-Dir Homepage & Real Chrome E2E

- **Fixed Fatal Boot Crash (`escapeHtml is not defined`)**: Replaced all 24 `escapeHtml` calls in Workbench rendering with `escHtml`, restoring homepage **Settings**, right-hand chat dock, and Workbench tabs.
- **Fixed False "Must Be Inside Parent Directory" Error**: Added `canonicalizeDir` + `relativeInsideDir` to normalize Windows backslashes (`\`), case-insensitive drive/folder paths, macOS symlinks (`/var` → `/private/var`), and absolute child paths, raising max nesting depth to 8.
- **Native OS Folder Picker for Creating Sub-Workspaces**: Replaced the custom in-modal folder list with a native OS folder chooser (`osascript` Finder on macOS, `FolderBrowserDialog` on Windows, `zenity`/`kdialog` on Linux) rooted at the main project with native New Folder support.
- **Fixed Empty Directory Skipping Homepage + Added Real Chrome E2E**: Enabled `hubMode` for `clado start <any-dir>` and empty workspace switches with immediate `#clado-lobby` rendering, and added headless Chrome CDP E2E tests (`test/browser-e2e.test.js`) asserting zero browser exceptions.

## 0.6.0-beta.15 · Left Floating Workbench & Panel Slot Protocol, 3-Tier Group Chat Visibility, Ephemeral Subagents & 12 Blocking Bug Fixes

- **Left Floating Workbench Panel & Standardized `window.CladoPanelSlots` Protocol**: Adds a quiet **Workbench** trigger pill beside the bottom-left directory pill (keeping the left screen edge 100% clean). The floating panel never auto-pops, never dismisses on outside canvas clicks, preserves mounted DOM state when hidden, and drags/resizes freely up to the chat dock's left edge. Ships 3 built-in slots ready for future plugin extraction: **File Tree (`files`)** with lazy root expansion & plain UTF-8 text viewer + line numbers (`/library/fs-tree`, `/library/fs-file`), **File Diff (`diff`)** for all AI-edited workspace files, and **Execution Inspector (`inspector`)** for ephemeral subagents (with live Stop) and full tool call arguments/results.
- **3-Tier Group Chat Visibility & Single-Member Task Bar**: The **All** view is now 100% pure dialogue (hiding all thinking traces, tool traces, and subagent traces). Switching to a **single-member filter** reveals default-collapsed thinking traces, a compact 1-line clickable tool/subagent directory (zero inline JSON/log dumps) that smart-routes clicks to Workbench `diff` / `files` / `inspector` or canvas focus, plus a 1-line collapsed top task/subagent bar shown only when that member has unfinished tasks or running subagents.
- **Ephemeral Promptless Subagents (`clado_subagent`) & Lightweight Tasks (`clado_tasks`)**: Lead/member agents can dispatch atomic tasks with `mode: 'sync' | 'async'` and `context: 'fresh' | 'inherit'` (compact 6-message digest), inheriting the parent model (with optional lightweight override) and staying strictly within parent permissions. Subagents never join the room member strip, run in-memory (`SessionManager.inMemory()`), enforce a **strict 1-level nesting cap** (omitting `clado_subagent` inside child sessions), and inject structured completion receipts on the parent's next turn for async runs.
- **12 Blocking Group Chat, Status & Tool Fixes (B1–B12)**: Unified room member sessions with the Session API and routed `clado_session_open`/`clado_session_send` (with warm-session `turnHooksRef` delegation fixed) directly into the active Room with live `room.activity`/`room.delta`/`room.tool`/`room.ask_user`/`room.message` SSE; reconciled `overlayLiveSession` against in-memory `liveRuns` for zero-lag `status`; supported Markdown-wrapped `**@Name**` mentions, accurate `targets`-based member filtering/routing, and click-outside dismissal on `+ Member`; fixed dual-workspace parent file edit broadcasts + `#clado-code-toast`; preserved readable Unicode links in `clado_links connect`; normalized `clado_nodes` field aliases with explicit error guidance; and added configurable `askUserTimeoutSec` (default 300s / 5 min) in Settings Center.

## 0.6.0-beta.14 · Group Question Cards & Per-Member Model Fix, True Nested Glass Blur, Visual-Center Focus, Mindmap Media Relayout & Right-Click Delete

- **Group Chat & Multi-Member Fixes**: Fixed `room_ask_user` event type overwrite so interactive question option cards render reliably for both lead and non-lead members; fixed click bubbling that dismissed the member right-click temp editor; collapsed thinking and tool traces by default (including inline `<think>`/`<thought>` extraction); added an explicit member switcher bar to the bottom model popover so per-member model overrides never mutate other members; replaced running member blue borders with subtle dot pulses and in-place chip updates so clicking **All** always responds immediately; removed the rollback button and redundant current-canvas chip above the composer, and enabled width resizing while the chat dock is collapsed.
- **True Nested Glass Blur, Visual-Center Focus & Overlap Prevention**: Moved `backdrop-filter` to `::before` pseudo-elements on dock drawer, composer, and member editor (`isolation: isolate`) so all nested popovers blur underlying text cleanly in Chromium/Safari; updated canvas focus panning to center vertically and offset horizontally by the open right-hand chat dock width; added SVG `viewBox` `aspect-ratio` stabilization, `relayoutMindPositions()` + `ResizeObserver` + image `load` watchers in mindmap and cards modes to prevent media overlaps; widened document mode layout to responsive `min(1440px, 84vw)`.
- **Sticky Notes Fix, Right-Click Delete, Directory Pill Cleanup & `.md` Standardization**: Fixed `canvas_objects_upsert` sticky notes losing body text and color; enabled right-click context menus in both cards and mindmap modes with **Delete Sticky Note** and **Delete Card** (`POST /library/delete-node`); simplified the bottom-left directory toggle to `[currentFileName | N canvases]` (removed main workspace name); unified new canvases and `clado_create` to `.md` (keeping legacy `.mdc` readable); stopped auto-popping the right code diff drawer on AI file edits.

## 0.6.0-beta.13 · Fixed Main Workspace `hub-staging` Redirect, Translucent Glass Blue-Text Aesthetics & Folder-Picker Sub-Workspace Modal

- **Fixed `clado start` Redirecting to `~/.clado/hub-staging`**: Removed the legacy `hub-staging` fallback so running `clado start` in any directory always mounts `process.cwd()` as the main workspace. Scoped `hubMode` strictly to the root URL when no root canvases exist yet so opening a sub-workspace (`?workspace=...`) never pops back to the lobby.
- **Translucent Glass + Crisp Blue Text (Light & Dark)**: Replaced muddy grey `--clado-ui-prism-*` surfaces with clear frosted glass + crisp blue text (`#1d4ed8` light / `#93c5fd` dark) and hairline blue rims, and added frosted glass `backdrop-filter` to primary buttons and custom dropdown menus (`.clado-cselect-menu`).
- **Dedicated Glass Modal for Creating Sub-Workspaces**: Replaced the inline horizontal bar with a persistent liquid-glass modal (`#clado-subws-modal`) immune to background `clado:meta-updated` re-renders, featuring **1. Pick or Create Folder** (browse/select/drill into folders inside the current main workspace, or type a new relative folder name) and **2. Choose Starter Workflow (Team Bundle)** as clearly labeled 2-column cards.

## 0.6.0-beta.12 · Per-Member Model & Context Linkage, Auto-Fetch Provider Models, Secondary Vision Fallback, Team Bundles, Official Presets Toggle & Full-Screen Settings

- **Per-Member Model & Context Linkage**: Fixed `usage` event attribution in group chats so each member's context usage updates its own `sessionId` instead of overwriting `main`. Clicking a member filter chip switches the footer model chip and context meter to that member (picking a model sets that member's per-room temp model). Clicking the context meter opens a full-room member breakdown with per-member model, context usage bar, and **Compact** button. Added a per-room temporary model dropdown to the member right-click editor, switched the composer attach icon to a file icon, and fixed the macOS collapsed bar button styling and resize-handle overlap.
- **2+1 Configuration Model & 4 Core Capabilities**: Persisted Settings Center scopes streamlined to **Global** and **Main Project** (sub-workspaces inherit main-project roles, Team Bundles, and preset toggles), while sub-workspace and room tweaks live in-place at runtime. Added **Auto-Fetch Provider Models** (`fetch_provider_models` for OpenAI `/models`, Anthropic `/v1/models`, Gemini `/models`, Ollama `/api/tags`) with searchable checkbox import; **Secondary Vision Model** (`secondaryModels.vision`) that automatically analyzes images when the primary model lacks vision support; **Team Bundles (Workflows) CRUD** with per-member name/model/tempPrompt/disabledTools overrides and `weak`/`strict` permission modes; and **Official Presets Toggles** (master switch + per-item switches for 4 roles, 4 workflows, and 8 templates).
- **Homepage, Empty Onboarding, Top-Left Dropdown, Directory & Full-Screen Settings**: Homepage now strictly lists real `.clado` child sub-workspaces + **+ New Sub-Workspace**; empty workspaces show only workflow cards and hide the chat dock until a workflow is selected; top-left pill splits Logo (return to homepage) and `[workspaceName ▾]` (runtime dropdown for theme, status, settings, home); bottom-left directory focuses purely on the canvas tree; Settings Center is full-screen with default-white inputs, custom glass dropdowns (`.clado-cselect`, zero native macOS `<select>` popups), and calmer desaturated primary buttons.

## 0.6.0-beta.11 · Multi-Topic Group Chat & Room Event Bus, Sub-Workspaces & Workflows, 8-Group Settings Center, Unified Brand & PWA Shell

- **Multi-Topic Group Chat & Room Event Bus**: Workspaces ship with a default `room_main` and support multiple topic rooms with **room-level archive/restore** and Markdown/JSON export. Each room has one `main` lead member (default responder when no `@` is specified), per-member signature colors without letter avatars, monochrome user bubbles, and a soft circular `↑` Send button.
- **Dedicated `@` / `#` / `/` Triggers & Member Controls**: Keyboard-navigable (`↑↓` / `Enter` / `Tab` / `Esc`) triggers separate `@` (pure members: `@所有人`, in-room members, first-time auto-summon of preset roles; manual multi-instance cloning via `+ 成员`), `#` (L1 canvas cards, canvases, workspace files), and `/` (commands & skills). Right-click any member name or chip to `@`, temporarily rename or override per-room persona prompt, set `main`, filter, or remove.
- **Non-Empty Quote-Reply, Live Activity Strip, Steer-on-Mention & 40-Msg Lazy Window**: Guaranteed non-empty quote summaries across text, images, cards, files, links, and tool calls with click-to-jump flash; slim live activity strip with per-member Stop; mid-run `@member` auto-steers; peer Agent `@` handoff (bounded to hop 2); 40-message frontend memory window with scroll-up lazy loading; `room_public` vs `internal_trace` event bus with external channel fields and cross-room MCP `clado_session_list`/`read`.
- **Sub-Workspaces, Workflows, 8 Templates & Seed-First Growth**: Create sub-workspaces directly inside an open parent repo (canvases & rooms stored in child `.clado/`, code tools targeting parent repo root); 4 built-in workflows + plugin `contributes.workflows`/`contributes.templates`; added `api-design.mdc` (8 templates total) with `defaultView`/`growthStyle`/`headingRoles` frontmatter; upgraded platform context to Seed-First progressive growth and audited `docs/agent-reference.md` for complete feature coverage.
- **8-Group Settings Center v3 & Typed Plugin Slot Forms**: Consolidated 16 tabs into 8 grouped sections (backward-compatible via `LEGACY_TAB_MAP`), pure-white inline Provider → Model → Model Detail expansion with 2px guide rail, and typed JSON-Schema plugin slot forms (`x-widget`, `x-secret`, `enumLabels`, `placeholder`, `unit`, `order`, `group`, `x-clado`).
- **Unified Brand, Mindmap Tree-Only Wires & PWA App Shell**: Unified Clado logo, restrained glass tokens, richer dark-mode blue accents, hierarchy-only mindmap wires, and Edge/Chrome PWA install support (`/manifest.webmanifest`, `/clado-icon.svg`, `/sw.js`).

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
