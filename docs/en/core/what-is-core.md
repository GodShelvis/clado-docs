# Local files and runtime

Files, the interface and models can be used separately. Reading and building canvases requires no model. Chat sends task context to the configured provider. Check what can be shared before connecting an external service.

## Directory layout

```text
project/
  AGENTS.md
  .clado/
    doc/
    templates/
    plugins/
  walk/
    .cladospace/
      space.json
      doc/
```

This is the usual layout. Local configuration determines the actual document directory. Project instructions can span workspaces. Each workspace keeps its own conversation, tasks and documents. Global model configuration and credentials live under `~/.clado/agent/`.

## Choosing a command

`clado start` opens the project workflow. `clado serve` serves an existing directory. `clado build` exports static HTML without the local workbench, chat or plugin server. See [CLI reference](/en/reference/cli).

## Two states to check in the 0.7 preview

A working copy can be ahead of its Markdown file. Open [the same sentence in both views](/en/guide/edit-canvas) before sending the file. To keep private, unsynced work, [verify a library backup](/en/reference/recovery). Keep project files and settings separately.
