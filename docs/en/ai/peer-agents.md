# Peer Agent Teams & Unified Session Pool

Clado unifies **new sessions, older sessions, and peer agents** into a single real-time session pool — dynamically sorted by activity recency, free of separate "history" vs "clone" silos, and supporting 1-click archive or deletion anywhere.

## Real-Time Activity Sorting & Unified Session Strip

- **Dynamic Activity Order**: Active sessions (`< 30s` since last action) always rank first and expand to show `Name + 1-line live status`; idle older sessions (`> 30s`) follow in descending recency order and shrink to show **only their name** (pulling out on hover). Whenever an older session or peer is woken up, it immediately moves to position #1.
- **New & Old Sessions Together**: `＋ New` and `Sessions (N)` sit directly alongside the live pills. Opening `Sessions (N)` displays new, active, idle, and archived sessions in a single sorted list.
- **Archive, Restore & Delete**: Every session can be archived, restored, or permanently deleted from the single-session header, via long-press / right-click on its pill, or inside the unified session list (`24h` default auto-archive for idle sessions).

## Non-Blocking Peer Mailbox & Guards

- **`spawn_peer` & `message_peer`**: Peers send `handoff` or `notify` messages mid-task without blocking; `notify` forbids ack loops and an **8-hop cap** prevents autonomous ping-pong.
