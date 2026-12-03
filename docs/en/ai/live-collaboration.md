# Live Spatial Presence, Card Breathing & Code Diff

Clado makes multi-role AI collaboration spatially legible directly on the canvas—without noisy popups or manual locking.

## Bottom-Integrated Card Presence (Scheme 1)

Whenever any role reads, edits, or builds around a card, the card's bottom edge smoothly integrates a same-tone status strip:

- **Integrated Bottom Bar + `1px` Feathered Hairline**: Displays `Role · Live Action` directly along the bottom edge with a subtle `1px` feathered light line and downward ambient breathing aura (matching the `1px` downward glow on the bottom role pills).
- **Multi-Role Concurrency**: When multiple roles touch the same card simultaneously, the strip rotates every `2.8s` with compact color indicator dots and a hover overview; clicking jumps directly to that role's session or Code Diff drawer.
- **Smart Per-Canvas Lifecycle (Automatic, Zero `×` Clutter)**: Presence attaches automatically whenever internal roles or external `/mcp` clients invoke tools. All cards touched during a turn accumulate with live action verbs (`Creating`/`Editing`/`Deleting`/`Linking`), switch to past-tense afterglow when the turn finishes or stops, arm the configurable fade timer (`0 / 10 / 15 / 30 (default) / 60s`) strictly upon user interaction on **that specific canvas**, and auto-clear untouched badges after **30 minutes**.
- **Zero Directory Coupling**: The bottom-left document directory stays calm and uncoupled from card breathing animations.

## Zero-Flicker Hot Reload & Inline Diff

- **In-Place `/library/doc.json` Updates**: Canvas edits stream over SSE and patch cards in place without reloading the iframe, animating newly added links with a gentle light beam.
- **Code & Git Diff Drawer**: Inspect referenced workspace source files and live Git diffs side-by-side in the right drawer while reviewing architecture cards.
- **Native `ask_user` Decision Cards**: Architectural trade-offs surface as champagne-glass decision cards pinned to the bottom of the chat stream, supporting preset options and free custom answers.
