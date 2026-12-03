# Decoupled Personas & Auto-Injected Platform Context

External or custom personas should never have to learn or repeat how Clado works. Clado strictly separates **Role Craft** from **Platform Usage**.

## 1. Pure, Tool-Agnostic Personas

Whether using built-in personas (`Lead Architect`, `Developer`, `QA Engineer`, `Archivist`) or creating your own custom persona (such as a Unit Test Specialist), the persona prompt focuses **only** on professional workflow, engineering rigor, and deliverables—zero boilerplate about Clado's MCP tools or syntax.

## 2. Auto-Materialized Platform Docs

On install and startup, Clado automatically ensures two inspectable Markdown files exist on disk under `~/.pi/agent/`:

| File | Injection Mode | Contents |
| --- | --- | --- |
| `~/.pi/agent/clado-context.md` | **Always injected** into every role session | Core Clado philosophy (plain `.md` canvas, strict acyclic DAG, 3 views), essential tools (`clado_documents`, `clado_nodes`, `clado_graph`, `ask_user`), and rich-media syntax (`svg`, `ui`/`html-preview`, video/audio) |
| `~/.pi/agent/clado-reference.md` | **On-demand reference** (path advertised in core context) | Full detailed handbook covering edge cases, tag anchors, cross-doc links, and advanced formatting rules |

## 3. Inspect, Edit, Automate, or Reset Anytime

Open **Settings → Workspace & Platform Context** to switch across four sub-tabs:
- **Project Memory (`AGENTS.md`)**;
- **Automations & Event Bus**: Enable the 1-click **Memory Scribe** preset (`10m` interval, `20m` active window, `onlyIfActive` zero-token skip), subscribe to 6 categories of system events, run rules on demand, or pause globally;
- **Injected Platform Context (`clado-context.md`)** & **Full Reference (`clado-reference.md`)**: copy exact disk paths, edit inline, or reset defaults with one click.

## 4. Accurate Auto-Compaction & Long-Chat Memory Pagination

- **Accurate Window Metering & Fallback Compaction**: The context gauge strictly tracks single-turn window usage (no cumulative fallback), clamps `keepRecentTokens` proportionally to the configured trigger percentage (`50%–95%`), and runs a post-turn fallback `session.compact()` if the threshold is reached.
- **Per-Session Sharded History & Scroll Unloading**: Full histories persist without truncation in `.clado/sessions/<id>.messages.json`. The drawer loads the latest 30 messages initially, fetches older pages upward on scroll (`GET /library/agent/sessions?id=...&limit=30&before=<idx>`), and unloads oldest DOM nodes back to 40 when scrolling back near the bottom (`> 60`).
