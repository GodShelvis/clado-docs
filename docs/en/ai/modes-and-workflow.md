# Modes, Plan/Act & Mid-run Steering

## Hard `Plan / Act` Read-Write Separation

- **`Plan` Mode (Read-Only)**: Enforced directly at the tool-router boundary. Only read tools (`clado_documents(read/list)`, `probe_*`, read-only shell commands, `canvas_focus`, `ask_user`, and checklist updates) are allowed; all write tools are physically blocked.
- **`Act` Mode (Read-Write)**: Unlocks canvas mutations, plugin capabilities, peer spawning, and 3-tier permission-gated shell execution.
- **Personas with Initial Context**: Built-in and custom personas bind both a role system prompt and a default initial context template used when spawning peer agents.

## Mid-run Steering & Interruption

The input bar stays unlocked while an agent runs:
- **Gentle Steer (Default)**: New instructions queue behind the currently executing single tool call (~1s) and inject cleanly into Segment 4 tail context without breaking prefix KV cache or discarding completed work.
- **Hard Stop (`■ Stop`)**: Immediately aborts active streams and child processes.

## Granular Checkpoints (`↺ Rollback Turn`)

Before the first write in any turn, Clado records a lightweight snapshot under `.clado/checkpoints/`, allowing 1-click rollback of canvas and workspace file edits from the single-agent detail view.
