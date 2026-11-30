# External Integration: MCP & ACP

Clado operates as a bidirectional protocol hub alongside its built-in Agent:

1. **Inbound — Streamable HTTP MCP Server (`http://127.0.0.1:4317/mcp`)**: Exposes 8 cohesive, optimistic-locked tools (`clado_workspace`, `clado_templates`, `clado_documents`, `clado_nodes`, `clado_links`, `clado_batch`, `clado_capabilities`, `clado_screenshot`) so external clients like Claude Code, Cursor, or ZCode can read human selections and edit the live canvas.
2. **Outbound — ACP Executor Dispatch**: Packages approved canvas architecture specs and mindmap test trees via Agent Client Protocol to local coding executors (ZCode, Codex, Claude Code), followed by `probe_git_diff` verification back on the canvas.
