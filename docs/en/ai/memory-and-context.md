# Project knowledge and workspace memory

Click the gear in chat or open **工作台 → 工作区设置**. Decide who needs the information before saving it.

![工作台设置 / Workspace settings](/images/workspace.png)

## Where to save information

- **Project knowledge** is shared across the project. Keep stable rules in the root `AGENTS.md` and reusable findings in project knowledge.
- **Workspace memory** records constraints for this task, such as a rainy-day route only. Other workspaces do not need that constraint.
- **Team and personal experience** appear in the corresponding global profiles. The former describes collaboration and the latter concerns one role.

## Share a reviewed entry

Manage individual records in workspace settings. Only the project has a fixed `AGENTS.md`. Choose **共享经验** on a record, review the copy and select the workspace, project, a team, an expert or global scope. The original stays in place.

Only a person can select **全局经验** and confirm **确认共享到全局**. Remove project details and secrets first. Edit or delete the global copy in **Settings → Collaboration → Experience library → Global experience**. Assistants cannot promote entries automatically.

![共享经验 / Share experience](/images/share.png)

The model also receives system instructions, persona and team guidance, relevant memories and recent messages. Permissions govern tools. Summarization can lose earlier details, so write important conclusions back to the document.

## Review notes before archiving

Each expert has a private staging area in each workspace. Those notes follow the expert’s long-term context. In Workspace settings, select an expert, edit a note and drag it to a destination. You can also select several notes and save them together. The next turn uses the new scope.

When archiving, review every remaining note. Save or discard all notes before completing the wrap-up. You can leave and return later. Completed saves persist. Restore archived workspaces from Home.

![Reviewing staged notes during workspace wrap-up](/images/settlement.png)

The experience library in Settings shows retained items only. Sharing creates an independent copy. To move an item, verify the destination copy and then delete the original.

## Why are there no new notes?

With collection enabled, each expert normally reviews after six turns or a clear preference or correction. Reviews triggered during the five-minute cooldown are deferred. Failed reviews retry after the next turn. A review can finish without adding anything if the material is already covered or has no lasting value.

The prompt lasts 30 seconds. Accept saves to the current workspace by default. You can still review staged notes in workspace settings after the prompt closes.
