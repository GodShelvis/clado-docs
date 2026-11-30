# Agent Overview & Model Integration

Clado has evolved from a passive visual context canvas for external AI into a complete **Spatial Engineering Agent Platform (`clado.agent` · Inspiration)** — combining a **4-segment cache-preserving context engine, peer agent teams, Plan/Act read-write separation, controlled shell execution, checkpoints, and a full-open tuning panel**.

## Native Dual-Protocol Streaming

- **Anthropic Messages API (`/v1/messages`)**: Native rolling **4-breakpoint Prompt Caching (`cache_control`)**, `thinking_delta`, and streaming `tool_use` parsing.
- **OpenAI Chat Completions (`/v1/chat/completions`)**: Compatible with OpenAI, DeepSeek, Kimi, Qwen, and Ollama with automatic prefix block KV caching and `reasoning_content` streaming.

## Workspace `.clado/` Layout

| Path | Git Tracked | Purpose |
| --- | :---: | --- |
| `.clado/memory.md` | Yes | Persistent workspace memory (also auto-reads read-only `AGENTS.md` / `CLAUDE.md`) |
| `.clado/rules/*.md` | Yes | Modular static workspace rules locked in Segment 1 cache |
| `.clado/objects/` | Optional | Multi-instance canvas plugin objects (e.g. sticky notes) |
| `.clado/sessions/` | No | Single-agent and peer agent histories (`24h` standby retention by default) |
| `.clado/checkpoints/` | No | Granular pre-write snapshots for 1-click turn rollback |

## Guide Chapters

1. [Modes, Plan/Act & Mid-run Steering](/en/ai/modes-and-workflow)
2. [Memory, Real-Time Canvas & Cache Segmentation](/en/ai/memory-and-context)
3. [Peer Agent Teams & Subagents](/en/ai/peer-agents)
4. [Tools, Shell Execution & Permissions](/en/ai/tools-and-permissions)
5. [Configuration & Tuning Panel](/en/ai/configuration-panel)
6. [Live Presence & Human Decisions](/en/ai/live-collaboration) & [External MCP & ACP](/en/ai/mcp-protocol)
