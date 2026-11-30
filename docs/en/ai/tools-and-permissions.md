# Tools, Shell Execution & Permissions

Every tool call in Clado routes through the Layer 1 unified plugin & permission bus:

1. **Canvas & Docs**: `clado_documents`, `clado_nodes`, `clado_links`, `clado_batch`, `clado_templates`, `canvas_focus`, `clado_screenshot`.
2. **External & Multi-Instance Plugins**: `clado_capabilities` dynamically invokes installed UI/tool plugins and `multi` canvas instances.
3. **Read-Only Code Probes**: `probe_tree`, `probe_search`, `probe_read`, `probe_git_diff`.
4. **Controlled Shell (`run_command`)**: Workspace-sandboxed `cwd`, execution timeout recovery, and head/tail truncation for oversized logs.

## 3-Tier Permission Gate

- **Level 1 (Read-Only Whitelist)**: `ls`, `rg`, `git status`, `git diff`, and unit tests run silently.
- **Level 2 (Workspace Writes / Builds)**: Surfaces a compact frosted-glass approval bubble right above the requesting peer capsule (`Allow Once / Allow Session / Deny`).
- **Level 3 (Destructive / Out-of-Bounds)**: Blocked by default (`rm -rf`, `git reset --hard`, path traversal).
