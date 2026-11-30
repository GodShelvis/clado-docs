# Microkernel Architecture

Clado follows a **4-Layer Protected Microkernel** design built around a **Plugin = Capability Container** model:

![Clado 4-Layer Microkernel Architecture](/images/arch-4layer.svg)

- **Layer 0 (Plain Text Single Source of Truth)**: Standard `.md`, `.clado/templates`, `.clado/objects` (multi-instance plugin objects), `.clado/plugins`, `.clado/sessions`.
- **Layer 1 (Immutable Core Kernel · `clado.host`)**: Markdown/Tag Parser + Diagnostics, multi-workspace serial locks, Canvas Runtime + SSE, **Unified Tool & Action Bus**, **Host Keybinding & Two-Tier Context Menu Dispatcher**, **Unified Selection Registry**, Streamable HTTP MCP Adapter, and Plugin Sandbox.
- **Layer 2 (Protected Built-in Plugins · `clado.*`)**: `clado.view.{cards,mindmap,doc}`, `clado.docs`, `clado.canvas`, and `clado.{brand,view-controls,directory,agent}`.
- **Layer 3 (External Plugins & Multi-Source Marketplace)**: Pure UI (`ui`), pure background tools (`tool`), hybrid (`hybrid`), multi-instance canvas objects (`multi`), and ACP coding executors (`executor`) with tiered permission auditing.
