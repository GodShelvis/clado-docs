# Semantic Tags & Precision Links

For a card, use `[rain plan](#Rain)`. To target a precise spot in the text, use a unique tag. To connect an existing call to a definition, use the word already in the code.

## Connect a call without adding a duplicate label

Ask the assistant to connect the `getUser` call on the first line of the first code paragraph to its definition in another card. Read both paragraphs first. In `clado_links` set `sourcePoint` and `targetPoint` separately. For this source point use:

```json
{"kind":"code","paragraph":1,"line":1,"text":"getUser"}
```

Paragraphs and lines start at 1. Use a unique literal match on that line for `text`. Omit it to link the entire line. Verify the actual occurrence at both ends. If the word is ambiguous, ask for clarification.

## 1. Six-Color Semantic Palette

| Class / Alias | Pill Form | Dot Form | Semantic Meaning |
| --- | --- | :---: | --- |
| `.green` / `.add` | <span class="demo-tag green">Added</span> | <span class="demo-dot green"></span> | **Added** — new endpoint, field, or branch |
| `.amber` / `.mod` | <span class="demo-tag amber">Changed</span> | <span class="demo-dot amber"></span> | **Changed / Caution** — modified behavior or alert |
| `.red` / `.del` | <span class="demo-tag red">Removed</span> | <span class="demo-dot red"></span> | **Removed / Risk** — deprecated or high-risk item |
| `.blue` / `.spec` | <span class="demo-tag blue">Spec</span> | <span class="demo-dot blue"></span> | **Spec / Contract** — requirement or core flow |
| `.purple` / `.note` | <span class="demo-tag purple">Note</span> | <span class="demo-dot purple"></span> | **Note** — async behavior, fallback, extra context |
| `.gray` (default) | <span class="demo-tag gray">Anchor</span> | <span class="demo-dot gray"></span> | **Neutral Anchor** — general target |

## 2. Two Visual Forms (Always Left-Aligned for Incoming Wires)

- **Text Pill**: `[Added]{#idempotency .green}` renders as a soft pastel pill.
- **Pure Dot**: `[]{#cb-verify .amber}` renders as a crisp **`5.5px` pure dot with zero outer ring**, auto-pinning cleanly to the left of the line/bullet regardless of where it is typed in Markdown.
- **Code Block Trailing Comments** (supports `//`, `#`, `--`, `/* */`, `<!-- -->`):
  ```ts
  verifySign(req); // {#verify-sign .blue}
  return ledger.commit(req); // {#commit-ledger .green Commit}
  ```
  Clado strips the trailing `{#...}` visually and places the dot or compact pill in the **left gutter** of that code line.
- **Mermaid Comment Tag**: `%% {#SETTLE .green}` anchors wires to the left edge of the Mermaid node box.

## 3. Linking & Uniqueness

- Same-document Tag link: `[Verify Signature](#verify-sign)` or `[Verify Signature](PaymentGateway#verify-sign)`
- Cross-document Tag link: `[Idempotent Commit](ledger.md#idempotency)` (preserved automatically on file moves/renames)
- Duplicate Tag IDs in the same document trigger the `MD_TAG_DUPLICATE_ID` error diagnostic.
