# Projects, workspaces and canvases

A project groups related work. Each workspace has one group conversation and can contain multiple canvases. A city guide can have separate conversations for walking routes and interviews.

![项目与工作空间 / Projects and workspaces](/images/start.png)

## Choose the right entry

- Switch the canvas with the lower-left filename. The conversation stays in place.
- Click the project or workspace name at the top left to switch it. Click Clado for settings or Home. On the home screen, expand the project, hover over a workspace and choose **直接进入**.
- For a separate task create another workspace and choose its team and goal.
- Start multiple projects with `clado start ./project-a ./project-b`. Each project has a separate service URL. Point external tools at the matching MCP URL.

## Where data lives

Projects normally use `.clado/` and child workspaces use `.cladospace/`. The respective `doc/` folders contain canvases unless a different document root is configured. Preserve hidden folders and the root `AGENTS.md` in backups. Keep global provider credentials out of the repository.

[Workspace memory and project knowledge](/en/ai/memory-and-context)
