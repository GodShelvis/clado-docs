# Pi 1.x Engine & Free Multi-Role Workbench

Starting in `0.6.x`, Clado embeds the **Pi 1.x SDK (`@earendil-works/pi-coding-agent`)** directly as its spatial engineering workbench engine—replacing legacy custom harnesses and blocking permission popups with native session persistence, decoupled personas, and free multi-role collaboration.

## Core Capabilities

- **Pi 1.x Native Runtime**: Uses `createAgentSession`, `ModelRuntime`, `DefaultResourceLoader`, and native JSONL session persistence with zero blocking permission dialogs.
- **Free Multi-Role Collaboration (No Forced Pipeline)**: Built-in roles (`Lead Architect`, `Developer`, `QA Engineer`, `Archivist`) and any user-created custom personas collaborate as equals within the same workspace. Clado deliberately removed hardcoded "Design → Delivery" handoff flows so each persona drives its own workflow naturally.
- **Decoupled Personas & Platform Context**: Personas describe only their domain methodology and quality bar. Clado automatically materializes `~/.pi/agent/clado-context.md` (core always-injected usage) and `~/.pi/agent/clado-reference.md` (full on-demand manual) and injects them into every session.
- **Direct Pi Config Integration**: All providers, models, MCP servers, skills, prompts, and runtime parameters write cleanly to `~/.pi/agent/` (`auth.json`, `models.json`, `settings.json`, `mcp.json`, `skills/`, `prompts/`) plus workspace `AGENTS.md`.

## Guide Chapters

1. [Free Multi-Role Workflow, Mid-Run Steering & Rollback](/en/ai/modes-and-workflow)
2. [Decoupled Personas & Platform Context Injection](/en/ai/memory-and-context)
3. [Live Spatial Card Presence & Code Diff](/en/ai/live-collaboration)
4. [Tools & Zero-Popup Execution](/en/ai/tools-and-permissions)
5. [Unified 5-Tab Settings Center](/en/ai/configuration-panel)
6. [Streamable HTTP MCP Protocol](/en/ai/mcp-protocol)
