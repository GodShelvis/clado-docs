# Configuration & Tuning Panel

To keep configuration calm and scannable, Clado uses a **clean 3-group single-line settings list with drill-down subpage editors** instead of cramming sliders and multi-line textareas onto the home screen:

1. **Context & Memory**:
   - `Canvas Real-Time Memory`: `Smart Delta (default)` / `Outline` / `Full` / `Off`
   - `Time Injection`: `Off` / `Date Only (default)` / `Tail Exact Time` / `System Header`
   - `Workspace Directory Index`: Toggle `On / Off`
   - `Persistent Memory (memory.md)`: Opens dedicated subpage to toggle and edit `.clado/memory.md`
2. **Personas & Session Lifecycle**:
   - `Personas & Peer Initial Context`: Opens dedicated subpage to edit persona prompts & peer context templates (with **Restore Default**)
   - `Context Compaction Prompt`: Opens dedicated subpage to adjust trigger threshold (`75%`), edit compaction prompt, and test compaction
   - `Auto-Archive Idle Sessions`: `6h` / `24h (default)` / `Never`
3. **Safety & Diagnostics**:
   - `Shell Execution Policy`: `Read-Only Auto (default)` / `Always Ask` / `Auto-Allow`
   - `Prefix Cache Hit Status`: Displays live hit rate (e.g. `99.4%`) and drills down into Segment 1–4 token counts.
