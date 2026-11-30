# Mobile & Touch Gestures

Clado delivers a keyboard-free, touch-native experience on phones and tablets (`≤ 680px`) while preserving every desktop HUD capability—ideal for reviewing architectures and directing AI from your phone over a tunnel plugin.

---

## 1. Canvas-Only Pinch Zoom (Never Zoom the Webpage)

- **Page-Level Zoom Lock**: Enforces `maximum-scale=1, user-scalable=no, viewport-fit=cover` and intercepts browser `gesturestart` / `gesturechange` events so floating glass controls stay crisp at 1:1 scale.
- **Unified Canvas Pinch**: Any 2-finger gesture anywhere on the stage (including over cards) smoothly zooms the internal `#stage` (`0.2x` – `2.5x`) around the finger midpoint and redraws wires in real time.
- **Smart Pan & Scroll**: 1-finger drag pans the canvas; scrollable long cards keep natural vertical scrolling while non-scrollable areas pan the canvas seamlessly.

---

## 2. Desktop vs Mobile Gesture Map

Clado separates **Actions** from **Device Triggers** so mobile needs zero keyboard modifiers (`Cmd/Ctrl`) or fragile double-taps:

| Action | Desktop | Mobile | Notes |
| --- | --- | --- | --- |
| **Highlight Call Chain** | Click card / Tag | **Short tap** | Primary reading gesture |
| **Jump Link / Open Lens** | Click link / `.zoomable` | **Short tap** | Opens pinch-zoomable Lens |
| **Context Action Menu** | Right-click / Keybinding | **Long press (~450ms)** | Floats a 30% glass menu beside your finger |
| **Multi-Select for AI** | `Cmd / Ctrl + Click` | **Long press → Select**, then **short tap** others | Top pill shows `N selected · Send to Agent` |
| **Focus Section** | Double-click / Context menu | **Long press → Focus** | Replaces fragile mobile double-tap |
| **Standalone Chain View** | Right-click / `Shift + Enter` | **Long press → Chain View** | Demoted into context menu to free long-press |
| **Move / Resize Card** | Drag header / corner handle | **Long press → Resize / Move** | Locked by default on touch to prevent accidental drags |
| **Create Object (e.g. Sticky Note)** | Keybinding (`N`) / Right-click canvas | **Long press blank canvas → + New Note** | Auto-populated from plugins declaring `context: "canvas"` |

---

## 3. Two-Tier Contextual Menu & Selection Rendering

All canvas plugins follow a bubbling **2-Mode Context Menu Protocol**:

1. **Mode 1 (Container Default)**: Long-pressing a plugin's frame or empty area opens host container actions (Select for AI, Resize, Remove) plus optional plugin container actions.
2. **Mode 2 (Sub-Region Target)**: Plugins can tag specific sub-elements (`data-clado-target="track"`) and implement `resolveContextMenu({ target, selection, instanceId })` to compute dynamic options in real time (e.g., showing `Add to Favorites` or `Remove from Favorites` based on live track state).
3. **Host-Rendered Glass Menu**: Coordinates are translated to the main viewport so context menus float freely outside small plugin iframes without clipping.

### Sub-Region Selection Rendering
- **Default Tier (`selectionRender: "default"`)**: Tag elements with `data-clado-selectable`; the SDK renders Clado's standard selection glow with zero custom CSS.
- **Custom Tier (`selectionRender: "custom"`)**: Listen to `onSelectionChange(selectedIds)` to render bespoke visuals (e.g., animated equalizer bars) while keeping the unified selection bar and AI context synchronized.

<div class="mobile-gallery">
  <figure>
    <img src="/images/mobile-canvas.png" alt="Clado Mobile Canvas View">
    <figcaption>Mobile Canvas: compact top bar + 30% crystal glass HUD</figcaption>
  </figure>
  <figure>
    <img src="/images/mobile-agent-sheet.png" alt="Clado Mobile Agent Floating Sheet">
    <figcaption>Floating liquid-glass sheet + ≥80% bottom AI aura</figcaption>
  </figure>
</div>
