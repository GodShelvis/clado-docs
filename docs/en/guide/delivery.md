# Share the finished work

Participants need to read the invitation. Organizers may need to keep editing it. For a simple handoff, rebuild `walk.html` from the verified `walk.md`, copy it to another folder and check both times and the rain plan.

```sh
clado build walk.md --out walk.html
```

> **0.7 preview** · Working copies, project packages and private library backups require a supporting build. [Check file sync](/en/guide/edit-canvas) first.

## Choose by what the recipient will do

| Goal | Send or keep | Verify |
|---|---|---|
| Read and follow links | HTML | Check links, images and static descriptions |
| Print or present | PDF or image when available | Check browser availability, page breaks, connectors and small text |
| Review a diff or use Git | Markdown, associated `.canvas.json` and referenced assets | Keep relative paths. Check for private notes |
| Continue editing | Full project ZIP | Restore to a new folder and verify cards, links and assets |
| Keep unsynced work privately | Private library backup | Verify and test recovery. Keep original project files separately |

## Run a recipient check

1. Working copy quick exports include only selected cards when a selection exists. Children are excluded. Open **更多导出…** to check the scope. Older file views can include subtrees. Check that the rain plan is included.
2. Close the workbench and open the reading copy in another folder. Zoom into code and line ends. Check network resources and include readable fallback text for interactive components.
3. For editable work, [test recovery](/en/reference/recovery) and include the Clado version, entry point and open questions. Reading copies and partial exports cannot restore a complete project. Check annotations and paths before sharing. Keep private backups to yourself.
