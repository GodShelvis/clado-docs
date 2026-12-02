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

## 3. Inspect, Edit, or Reset Anytime

Open **Settings → Workspace & Platform Context** to:
- View the exact disk paths of `clado-context.md`, `clado-reference.md`, and project `AGENTS.md` (with one-click copy path);
- Edit the injected platform context directly in the browser;
- Reset back to Clado's built-in defaults with one click.

## 4. Live Context Window Meter & Auto-Compaction

The bottom composer displays a real-time context window gauge (total / used / remaining percentage). Click it to switch thinking effort (`off`–`max`), change streaming transport, or trigger manual compaction; auto-compaction thresholds (`50%–95%`) and preserved recent tokens are configurable in Settings.
