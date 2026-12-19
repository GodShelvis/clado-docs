# Markdown canvas

Clado reads Markdown in both `.md` and `.mdc` files. Project canvases normally live in `.clado/doc/`. Child workspaces use `.cladospace/doc/`. A level-one heading starts a card and deeper headings define its branches.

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

Use these code fences and media links in a card body.

| Syntax | Rendered Output | Zoom & Controls |
| --- | --- | --- |
| ```` ```svg ```` or raw `<svg>` | Sanitized native SVG (auto-injecting `xmlns="http://www.w3.org/2000/svg"` when omitted) with CSS/SMIL animations | View/Source toggle & full-screen Lens pan/zoom |
| ```` ```ui ```` / ```` ```html-preview ```` | Sandboxed (`sandbox="allow-scripts"`, no `allow-same-origin`) interactive UI prototype | Responsive preview, code and expanded view |
| ```` ```html ```` | Highlighted source block with top-right **Preview** button | On-demand sandboxed preview modal |
| `![alt](image.png\|svg\|webp)` | Standard Markdown images wrapped in `.zoomable.zimg` | Click to open full-screen Lens zoom |
| `[video](demo.mp4)` / `[audio](clip.mp3)` | Native HTML5 `<video>` / `<audio>` players via `/library/resource` | Direct playback inside cards |
