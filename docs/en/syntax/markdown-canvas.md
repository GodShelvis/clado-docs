# Markdown Canvas Spec

Clado stores **100% of canvas structure in plain Markdown**—zero hidden coordinate databases, zero binary lock-in.

## Plain `.md` Files

- Clado uses standard **`.md`** files (working natively across GitHub, VS Code, and Obsidian).
- Files under `<workspace>/.clado/doc/` appear automatically in the canvas directory.

## YAML Frontmatter

Frontmatter is optional (headless `.md` files fall back to the first `#` heading) and captures title plus human/AI template rules (`hard_constraints` / `soft_constraints`):

```yaml
---
title: Payment Fulfillment Call Chain
id: call-chain
version: 1
hard_constraints:
  - Each card maps to one cohesive boundary or method
  - Link from specific lines or semantic Tags rather than bare card-to-card tails
---
```

## Heading Hierarchy & Strict Acyclic DAG

- `#` (**L1**): Card boundary (Cards) / top branch (Mindmap) / major section (Doc).
- `##`–`######` (**L2–L6**): Nested sections inside a card / child tree branches in Mindmap / nested outline in Doc.
- **Strict Single-Direction DAG**: Links flow left-to-right; `clado_graph` and `graphCheck` block tail-to-head back-edge cycles and warn on excessive card fan-out.

## Rich Media & Interactive UI Prototypes (`CladoBlockRegistry`)

While staying 100% standard Markdown, Clado renders rich visual deliverables natively with full-screen Lens zoom across Cards, Mindmap, Doc, and Chain dialogs:

| Syntax | Rendered Output | Zoom & Controls |
| --- | --- | --- |
| ```` ```svg ```` or raw `<svg>` | Sanitized native SVG (auto-injecting `xmlns="http://www.w3.org/2000/svg"` when omitted) with CSS/SMIL animations | View/Source toggle & full-screen Lens pan/zoom |
| ```` ```ui ```` / ```` ```html-preview ```` | Sandboxed (`sandbox="allow-scripts"`, no `allow-same-origin`) interactive UI prototype | Desktop / `375px` Mobile toggle, Source switch & full-screen zoom |
| ```` ```html ```` | Highlighted source block with top-right **Preview** button | On-demand sandboxed preview modal |
| `![alt](image.png\|svg\|webp)` | Standard Markdown images wrapped in `.zoomable.zimg` | Click to open full-screen Lens zoom |
| `[video](demo.mp4)` / `[audio](clip.mp3)` | Native HTML5 `<video>` / `<audio>` players via `/library/resource` | Direct playback inside cards |
