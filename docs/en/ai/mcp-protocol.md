# External Integration: Streamable HTTP MCP (Full Parity)

Clado exposes a standard **Streamable HTTP MCP Server** at `http://127.0.0.1:4317/mcp` with full parity against internal Pi 1.x tools:

1. **10 Parity MCP Tools**: `clado_workspace`, `clado_templates`, `clado_documents`, `clado_nodes`, `clado_links`, `clado_batch`, `clado_capabilities`, `clado_screenshot`, plus **`clado_sessions`** (`list`/`read`/`open`/`send`) and **`clado_automations`** (`list`/`events_catalog`/`save`/`delete`/`pause`/`resume`/`run_now`).
2. **Card-Level Concurrent Auto-Rebase & Idempotency**: Concurrent writes to **disjoint cards** in the same document auto-rebase transparently (`rebased: true`), while same-card conflicts strictly return `409`. All write tools accept an optional `idempotencyKey` (5-minute deduplication cache returning `idempotentReplay: true`).
3. **Unified `--remote` Auth & Automatic External Presence**: When `--remote` is enabled, `/mcp` enforces the same token auth via `Authorization: Bearer <token>`, `?token=`, or Cookie. Any external `/mcp` write automatically broadcasts an amber **`外部 MCP`** presence bar on the affected cards and transitions smoothly into afterglow.
