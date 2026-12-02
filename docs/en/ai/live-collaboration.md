# Live Spatial Presence, Card Breathing & Code Diff

Clado makes multi-role AI collaboration spatially legible directly on the canvas—without noisy popups or manual locking.

## Bottom-Integrated Card Presence (Scheme 1)

Whenever any role reads, edits, or builds around a card, the card's bottom edge smoothly integrates a same-tone status strip:

- **Integrated Bottom Bar + `1px` Feathered Hairline**: Displays `Role · Live Action` directly along the bottom edge with a subtle `1px` feathered light line and downward ambient breathing aura (matching the `1px` downward glow on the bottom role pills).
- **Multi-Role Concurrency**: When multiple roles touch the same card simultaneously, the strip rotates every `2.8s` with compact color indicator dots and a hover overview; clicking jumps directly to that role's session or Code Diff drawer.
- **Runtime-Driven Auto-Lease / Auto-Unlock**: Presence never relies on the AI remembering to unlock. It stays lit while the turn is running, automatically transitions into configurable afterglow (`0 / 10 / 15 (default) / 30 / 60s` in **Settings → Appearance & Connection**) inside `finally` on finish/stop/error, and includes a 30-minute safety watchdog plus a one-click `×` dismiss button.
- **Zero Directory Coupling**: The bottom-left document directory stays calm and uncoupled from card breathing animations.

## Zero-Flicker Hot Reload & Inline Diff

- **In-Place `/library/doc.json` Updates**: Canvas edits stream over SSE and patch cards in place without reloading the iframe, animating newly added links with a gentle light beam.
- **Code & Git Diff Drawer**: Inspect referenced workspace source files and live Git diffs side-by-side in the right drawer while reviewing architecture cards.
- **Native `ask_user` Decision Cards**: Architectural trade-offs surface as champagne-glass decision cards pinned to the bottom of the chat stream, supporting preset options and free custom answers.
