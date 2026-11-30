# Configuration & Tuning Panel

Clado ships sensible defaults while exposing every prompt, memory switch, and compaction parameter inside the built-in **Agent Configuration & Tuning Panel**:

- **Memory & Context Switches**:
  - `Canvas Real-Time Memory`: `Smart Baseline+Delta (default)` / `Outline Only` / `Full Every Turn` / `Off` + re-anchor drift slider (`40%`);
  - `Time Injection`: `Off` / `Date Only YYYY-MM-DD (default, cache-safe)` / `Exact Time at Tail (cache-safe)` / `Exact Time in System Header (debug warning)`;
  - `Workspace Map` toggle & inline `.clado/memory.md` editor.
- **Persona & System Prompts**: Edit built-in or custom persona prompts, peer initial context templates, and base rules with 1-click **Restore Defaults**.
- **Compaction & Team Parameters**: Editable **Compaction Prompt**, window trigger threshold (`75%`), kept recent turns (`6`), manual compaction preview button, peer retention TTL (`24h` default), and max peer hops (`8`).
- **Live 4-Segment Cache Inspector**: Real-time breakdown of Segment 1–4 token counts and `cached_tokens` hit percentage.
