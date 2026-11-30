# Plugin & Tool Development Protocol

Clado unifies UI extensions and AI tools under a single **Plugin = Capability Container** model:
- A **Plugin** is the distribution, permission-audit, and sandbox unit.
- **Views (`ui`)** and **Tools (`tools`)** are capabilities declared by a plugin.
- **Built-in capabilities and external plugins share the exact same Tool Bus**—invoked by the built-in Agent, external AI clients via MCP, desktop keybindings, and mobile long-press context menus.

---

## 1. Three Plugin Capability Forms

| Form | Declares | Used By | Examples |
| --- | --- | --- | --- |
| **UI Only (`ui`)** | `ui` + `mounts` | Humans on canvas/HUD | Legend widgets, themes |
| **Tool Only (`tool`)** | `tools` (**no UI required**) | Built-in Agent, MCP, other plugins | Tunnel daemon, doc processors, issue sync |
| **Hybrid (`hybrid`)** | `ui` + `tools` | **Humans + AI together** | Document directory, **Sticky Notes**, review widgets |

---

## 2. Single-Instance vs Multi-Instance Objects (`instanceMode`)

- **`singleton` (Default)**: One workspace-wide instance (e.g., `clado.directory`, `clado.brand`, background tunnel).
- **`multi` (Canvas Entity Objects)**: Create any number of live instances on the canvas (e.g., `acme.sticky#note-1`, `#note-2`) persisted as plain text under `.clado/objects/`. Multi-instance plugins expose `list_instances`, `read_instance(ids)`, `create_instance`, `update_instance(id, patch)`, and `delete_instance(id)`. When AI updates an instance, Clado lights up the instance's bottom AI aura via SSE.

---

## 3. Unified Selection & Two-Tier Context Menu

- **Unified Selection**: Cards, semantic Tags, plugin instances (`plugin-instance`), and sub-region targets (`plugin-target`) all flow into the same selection payload sent to AI.
- **Selection Rendering**: Choose `selectionRender: "default"` (zero-CSS host outline) or `"custom"` (listen to `onSelectionChange(ids)` for custom visuals).
- **Dynamic Context Menu**: Tag interactive sub-regions with `data-clado-target` and register `plugin.onResolveContextMenu(({ target, selection, instanceId }) => [...])` to compute live menu actions rendered by the main Clado host (never clipped by small iframes).

---

## 4. Host Keybinding & Multi-End Dispatch

Any built-in or external plugin can bind recommended shortcuts to its tool IDs via `contributes.keybindings` with `when` guards (automatically muted while typing in inputs):

- **Precedence**: `User Custom Bindings > Built-in Protected Defaults > External Plugin Suggestions` (`Esc` is strictly kernel-reserved).
- **Automatic Mobile Projection**: Tools declaring `contexts` (`card`, `canvas`, `instance`, `global`) automatically surface in mobile long-press context menus and the `/` command list.
