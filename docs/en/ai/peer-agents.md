# Peer Agent Teams & Unified Session Pool

Clado unifies **new sessions, older sessions, and peer agents** into a single real-time session pool — dynamically sorted by activity recency, free of separate "history" vs "clone" silos, and supporting 1-click archive or deletion anywhere.

## Single-Row Draggable Session Strip & Right-Aligned Manage

- **Dynamic Activity Order**: Active sessions (`< 30s`) rank first and expand to show `Name + 1-line live status`; idle older sessions (`> 30s`) follow in descending recency order and shrink to show **only their name**. Waking any session immediately moves it to position #1.
- **Left-Aligned Single Row + Right-Aligned `Manage`**: Sessions stay in a single left-aligned horizontal row (draggable via touch or mouse) while `Manage (N)` stays pinned on the right. `＋ New Session` lives cleanly inside the `Manage` drawer alongside all active, older, and archived sessions.
- **Archive, Restore & Delete**: Sessions can be archived, restored, or deleted from the single-session header, via long-press / right-click on a pill, or inside `Manage` (`24h` default auto-archive).

## Non-Blocking Peer Mailbox & Guards

- **`spawn_peer` & `message_peer`**: Peers send `handoff` or `notify` messages mid-task without blocking; `notify` forbids ack loops and an **8-hop cap** prevents autonomous ping-pong.
