# Memory, Real-Time Canvas & Cache Segmentation

LLM inference engines match KV Cache strictly left-to-right from byte 0 (`Tools -> System -> Msg 1 -> ... -> Msg N`). Mutating a timestamp or replacing a canvas block inside `System` invalidates 100% of downstream conversation cache.

## Cold-to-Hot 4-Segment Prefix Architecture

1. **Segment 1 · Frozen Static Header (~100% Cache Hit)**: Deterministically sorted tool schemas, core rules, persona prompt, `.clado/rules/*.md`, and `.clado/memory.md` (coarse `YYYY-MM-DD` date at most; never seconds or mutable canvas text).
2. **Segment 2 · Lightweight Workspace Map**: Even with 50+ `.md` files, Clado injects a compact structural index (`file + H1 + H2 card titles + line count`, ~20–35 tokens/file) rather than dumping every file raw.
3. **Segment 3 · Append-Only History & Atomic Compaction**: History messages are never mutated in place. When crossing the window threshold (`75%` default), older turns summarize into a structured checkpoint while preserving `[assistant(tool_calls) + tool(results)]` pairs atomically.
4. **Segment 4 · Dynamic Tail (`Baseline Snapshot + Tail Delta`)**:
   - Opening `arch.md @v1` injects the baseline snapshot once (which settles into cached Segment 3 history on subsequent turns);
   - Editing 1–2 `#tags` (`@v1 -> @v2`) appends **only the compact card/line delta** at the tail — giving the Agent 100% real-time canvas perception without calling `read` while preserving ~99% prefix cache hits;
   - Re-anchors a fresh full snapshot only on file switch or when cumulative drift exceeds `40%` (configurable).
