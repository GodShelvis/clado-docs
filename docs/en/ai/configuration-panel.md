# Unified 5-Tab Settings Center

Clado consolidates all Pi 1.x runtime, persona, extension, context, and appearance settings into a single Liquid Crystal Glass **5-Tab Settings Center** that writes directly to `~/.pi/agent/` and workspace `AGENTS.md`:

1. **Models & Providers**:
   - Official presets for OpenAI, Anthropic, DeepSeek, Google Gemini, OpenRouter, SiliconFlow, Ollama, and custom compatible endpoints;
   - Editable per-provider max context window & max output tokens, online `/models` fetching, and runtime parameters (thinking level `off`–`max`, streaming transport `auto`/`sse`/`websocket`, auto-compaction trigger slider `50%–95%`, preserved recent tokens, auto-retry, and cache warmup).
2. **Roles & Templates**:
   - Manage built-in and custom personas focused strictly on domain craft (without Clado tool boilerplate), plus editable slash-command prompt templates under `~/.pi/agent/prompts/`.
3. **Extensions & Capabilities**:
   - Configure external MCP servers (`~/.pi/agent/mcp.json`) and manage `SKILL.md` libraries (`~/.pi/agent/skills/`).
4. **Workspace & Platform Context**:
   - Edit project root `AGENTS.md`, configure **Scheduled Wakeup & Event Subscriptions** (`.clado/automations.json`, 1-click Memory Scribe preset, 6-category event bus, global pause), and inspect/edit/reset `~/.pi/agent/clado-context.md` & `clado-reference.md`.
5. **Appearance & Connection**:
   - Light / Dark theme switching, **Card Afterglow fade duration** (`0 / 10 / 15 / 30 (default) / 60s` armed per-canvas upon user interaction, 30m cap), HD PNG export, and one-click Streamable HTTP MCP endpoint copy.
