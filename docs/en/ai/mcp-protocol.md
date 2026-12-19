# Connect over MCP

`clado start` and `clado serve` expose Streamable HTTP MCP. Copy the project’s printed endpoint, typically `http://127.0.0.1:4317/mcp`. Different projects may use different ports.

## Start with a read

Configure an HTTP-capable client with the endpoint. List the tools and inspect their input schemas. Replace the sample path with an absolute workspace path when calling `clado_workspace`.

```json
{"action":"inspect","workspace":"/absolute/path/to/project"}
```

## Tool selection

- `clado_documents`, `clado_nodes` and `clado_links` read and change content.
- `clado_templates` manages templates. Use `clado_batch` for combined operations and preview supported requests with `dryRun`.
- `clado_capabilities` lists extension capabilities. `clado_screenshot` requires an available view.
- Agent-enabled services may expose `clado_sessions` and `clado_automations`. Check the live tool list.

## Permissions and conflicts

Prefer local access. For authenticated remote services use the client’s secure credential settings for the bearer token. Read current revisions before writing. On conflict, reload and compare affected cards. Keep tokens out of documents and shared URLs.
