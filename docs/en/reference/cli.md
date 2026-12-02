# CLI Reference

| Command | Description | Common Flags |
| --- | --- | --- |
| `clado start [dir]` | **Recommended**: launch Workspace Lobby, live canvas, Pi 1.x Multi-Role Dock & Streamable HTTP MCP | `--port=4317`, `--mode=cards\|mindmap\|doc`, `--theme=light\|dark`, `--remote`, `--host=<addr>`, `--token=<secret>`, `--no-open` |
| `clado serve [dir\|file]` | Launch live read-only canvas & Streamable HTTP MCP (with auto-discovered sub-workspace cards) | `--port=4317`, `--mode=cards\|mindmap\|doc`, `--theme=light\|dark`, `--entry`, `--agent=off`, `--remote`, `--host`, `--token`, `--json` |
| `clado init [dir]` | Idempotently initialize `.clado/doc` & templates | — |
| `clado build [dir\|file]` | Bundle single-file self-contained offline HTML | `--out`, `--entry`, `--mode`, `--theme`, `--split`, `--strict` |
| `clado install [dir]` | Install single-file AI `SKILL.md` & user templates | `--list`, `--to <client>`, `--dry-run`, `--force` |
| `clado plugin <cmd>` | Manage local plugins & search lightweight registry | `list`, `create`, `install`, `remove`, `search` |
| `clado update` | Check or upgrade global npm installation | `--check`, `--json` |
| `clado version` / `changelog` | Show version or release notes | — |

## Common Examples

```bash
# Recommended: launch Workspace Lobby with multi-project switching and Pi 1.x dock
clado start .

# Enable remote/LAN safe mode with Token + HttpOnly Cookie auth
clado start . --remote --host=0.0.0.0 --token=my-secret-token

# Launch dark-theme canvas on a random port and emit JSON metadata
clado serve ./workspace --port=0 --theme=dark --json

# Export a strict single-file offline HTML deliverable
clado build ./workspace --out ./deliverable.html --strict
```
