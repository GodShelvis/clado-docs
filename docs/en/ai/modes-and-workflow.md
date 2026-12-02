# Free Multi-Role Workflow, Mid-Run Steering & Rollback

In `0.6.x` (Pi 1.x SDK), Clado replaces rigid pipelines and blocking permission popups with four lightweight control loops:

## 1. Free Multi-Role Collaboration

Clado removed the hardcoded "Design → Delivery" handoff UI. All personas in a workspace work as peers—whether built-in (`Lead Architect`, `Developer`, `QA Engineer`, `Archivist`) or custom. Select any cards on the canvas and click **Send to Current Session** to hand context directly to whichever role you choose.

## 2. Interactive `ask_user` Decision Cards

When facing architectural trade-offs, agents emit a champagne-glass `ask_user` decision card pinned to the bottom of the chat stream. You can pick recommended options or enter a free custom answer; stopping a turn or sending a new prompt automatically cleans up stale pending cards.

## 3. Chronological Mid-Run Steering (`steer`)

The composer stays unlocked while a role is executing tools:
- **Gentle Steer**: Sending a message mid-run persists a `{ type: 'steer', text }` block chronologically and streams a live `[Mid-run Steer]` bubble directly into chat so it never vanishes on refresh. If the session is momentarily outside its steerable window, your draft text is automatically restored.
- **Safe Stop**: Clicking **Stop** cleanly aborts streaming via `AbortController`, preserves partial assistant output and tool traces, and automatically releases card breathing presence into afterglow.

## 4. One-Click Canvas Snapshot Rollback

Before canvas mutations, Clado captures lightweight snapshots so clicking **Rollback** in the drawer header restores the previous canvas state in one click with zero-flicker live refresh.
