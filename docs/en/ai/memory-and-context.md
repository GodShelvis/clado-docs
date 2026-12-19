# Project knowledge and workspace memory

Click the gear in chat or open **工作台 → 工作区设置**. Decide who needs the information before saving it.

![工作台设置 / Workspace settings](/images/workspace.png)

## Where to save information

- **Project knowledge** is shared across the project. Keep stable rules in the root `AGENTS.md` and reusable findings in project knowledge.
- **Workspace memory** records constraints for this task, such as a rainy-day route only. Other workspaces do not need that constraint.
- **Team and personal experience** appear in the corresponding global profiles. The former describes collaboration and the latter concerns one role.

## Fixed and dynamic context

Use locked notes for instructions that automatic summaries should preserve. Dynamic notes can evolve. Save each section independently. Changes to project instructions write to disk. Review the diff and keep credentials out.

The model also receives system instructions, persona and team guidance, relevant memories and recent messages. Permissions govern tools. Summarization can lose earlier details, so write important conclusions back to the document.
