# Peer Sessions, Progress Guard & Workspace Scheduler

Clado unifies **all role sessions** into a single peer pool—no rigid hierarchies or hardcoded pipelines. Any role can inspect recent peer activity, wake or steer another session, or be awakened automatically by the workspace scheduler and system event bus.

## Multi-Session Collaboration Tools (Internal & `/mcp` Parity)

- **`clado_session_list(sinceMinutes?)`**: Lists active workspace sessions, optionally filtered to sessions active within the last `N` minutes (e.g., last 20 minutes).
- **`clado_session_read(sessionId, limit?)`**: Reads recent dialogue turns and tool traces from a peer session on demand.
- **`clado_session_open(roleId, title?, reuseLatest?)`**: Finds or creates a peer session for any built-in, plugin-bundled, workspace, or global role (throws an explicit error listing available roles if `roleId` is unknown).
- **`clado_session_send(targetSessionId?, targetRoleId?, message, wait?)`**: Sends a collaboration message to a peer session—waking it if idle or steering it live if running. Peer sessions mount the exact same plugin-bundled, workspace, and global MCP servers as the primary session.

## Progress Guard & Global Stop All

- **Progress-Based Circuit Breaker**: Any substantive tool call (`clado_create/update/nodes/links`, `edit`, `write`, `bash`, `ask_user`) resets the pair's bounce counter to zero, so productive multi-turn collaboration is never artificially truncated. Only **3 consecutive no-progress bounces** between the same pair trip the circuit breaker.
- **Stop All (`abort_all`)**: When multiple or background sessions are running, the session popover surfaces a red **Stop All** button to cancel all active runs at once.

## Unified System Event Bus & Workspace Scheduler

Persisted in `.clado/automations.json` and configurable by users or plugins under **Settings → Workspace & Platform Context → Automations** (or via `clado_automations`):

- **Periodic Scheduling with `onlyIfActive`**: Configure any custom interval and active-session window to wake a target role or session, with **`onlyIfActive`** enabled for **0-token skipping** whenever the workspace is quiet.
- **6-Category 27-Event System Bus**: Subscribe to `session.*`, `doc.*`/`card.*`/`link.*`/`tag.*`/`diagnostics.*`, `code.*`/`git.*`, `memory.*`/`context.*`, `schedule.tick`/`workspace.idle`, and `human.*` events with file/card/tag/role filters, self-trigger exclusion, debounce coalescing, and global pause.
