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
   - Inspect real disk paths, edit inline, copy path, or reset defaults for `~/.pi/agent/clado-context.md` (core always-injected platform guidance), `~/.pi/agent/clado-reference.md` (full handbook), and project root `AGENTS.md`.
5. **Appearance & Connection**:
   - Light / Dark theme switching, **Card Presence Afterglow duration** (`0 / 10 / 15 (default) / 30 / 60s`), optional canvas widgets (`lofi-studio-widget`, off by default), and one-click Streamable HTTP MCP connection JSON.
