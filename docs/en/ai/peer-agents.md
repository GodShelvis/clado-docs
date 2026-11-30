# Peer Agent Teams & Subagents

Alongside ephemeral read-only explorer subagents, Clado introduces **Peer Agent Teams** — independent, equal-level teammates with their own persona, initial context, and session memory that message each other mid-task.

## `30s` Breathing Cluster & Single-Agent View

To prevent noisy group-chat log spam, Clado keeps the default canvas HUD minimal:

- **Active (`< 30s` activity)**: Expands into a 30% frosted-glass live pill showing **only `Name + 1-line live status`** (e.g. `Architect · Editing PaymentGateway…`).
- **Dormant (`> 30s` idle)**: Smoothly shrinks down to display **only the agent's name**; hovering/tapping pulls out a preview.
- **Click for Single-Agent Detail**: Full reasoning, tool calls, peer messages, and checkpoints appear **only when you click a specific agent** to open its dedicated 1-on-1 view.
- **`24h` Default Standby Retention**: Finished peers stay quietly on standby for **24 hours (1 day)** by default before auto-archiving.

## Non-Blocking Peer Mailbox & Loop Guards

- **`spawn_peer` & `message_peer`**: Agent A can send a `handoff` or `notify` message to Agent B mid-workflow, waking dormant Agent B immediately with a visual pulse or queueing into running Agent B's Segment 4 tail.
- **Safety Guards**: `notify` messages forbid polite ack loops; an **8-hop cap** pauses autonomous peer ping-pong without human input; live card-territory hints prevent concurrent card overwrites.
