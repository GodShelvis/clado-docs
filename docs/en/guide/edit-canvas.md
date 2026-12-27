# Edit one passage

> **0.7 preview** · Use the local service with the working copy enabled. Remote and static pages do not offer this editor. Start with the original 09:00 [example](/en/guide/getting-started). Create an empty `project` folder.

## Make a change you can verify

1. From the parent folder run `clado init project`. Put `walk.md` in `project/.clado/doc/`. Run `clado serve project --no-open` and open the printed URL. Pick the file.
2. Open **Clado 画布工作副本** from the top-left menu or right-click the card and choose **在 Clado 工作副本中编辑**. Confirm the workspace and path.
3. Select the first card’s body, choose **直接编辑**, change only `09:00` to `09:30` and save with **保存正文**. Check **变更历史**. The forecast time should still be `08:00`.
4. To try AI editing, undo the change. Select the same passage and ask “Move only the meeting time from 09:00 to 09:30. Keep the location.” Check the target and model before sending. Wait for a recorded change before relying on the preview.
5. If another editor changed the target, copy your draft, cancel, reload and select the passage again. If disconnected, check history before repeating a request.

| Action | Shortcut | Where |
|---|---|---|
| Submit | Ctrl/⌘+Enter | Bottom input in the working copy |
| Undo a commit | Ctrl/⌘+Z | Outside text inputs |
| Redo | Ctrl/⌘+Shift+Z or Ctrl/⌘+Y | Outside text inputs |
| Ask Clado | Ctrl/⌘+Shift+K | With the assistant enabled. Change under Settings → Clado and save if needed |

Undo applies to one commit, including all its parts. Text fields have their own undo. Recheck file sync after undoing.

### Sending selected text to a model

If your build offers **仅本次** and **本轮复用**, the first option covers one submission. The second covers up to ten minutes in this working copy for the same service, model and selection. Up to three successful instructions can supply context. Each edit still needs your input. Revoke access with **撤回授权**. If the provider configuration changes, reopen the working copy and verify the recipient.

## Which copy will I see?

A file build reads that file on disk. A workspace build in the preview prefers the committed library version. The normal browser view starts on disk. Compare **预览本机库（试用）** with **切回磁盘预览** to see the difference without editing.

| Status or event | What to do |
|---|---|
| 已保存到本机 | The working copy has the change. Check the file before sharing or committing to Git |
| First takeover | Verify path and content before choosing 确认接管 |
| Need a file now | Choose 保存到文件, wait for 已同步 and search the disk file for `09:30` |
| External edit | Compare changes before choosing 确认导入并继续同步 to import them |
| Conflict or paused sync | Preserve both versions and reconcile differences before proceeding |
| Git branch or history change | Check the branch and recovery point before 重新读取并恢复 |

After a baseline exists, eligible commits normally trigger a sync attempt after 10 idle seconds or 120 seconds of continuous changes. Closing the dialog can leave a sync pending. Check the result on disk.

## Choose the right conversation

Ask Clado to compare options. Select text in the working copy to request an edit. Give [a team](/en/guide/multi-workspace) the job of verifying hours and tracking sources. Check what a remote model will receive.

### Hand a temporary conversation to a team

Suppose the discussion produced three venues and only one needs checking. Choose **发给团队** and select the relevant messages and references. Read the transfer preview, including images and references. Automatic masking can miss private details. Edit the text and verify the destination before sending. A temporary chat does not create a team. If a reference changed, select it again. If the response was interrupted, check team chat before resending.

If the library preview refuses a file alias, open the original document path shown by the workspace. Avoid alternate spellings and symbolic links.

[Link to a specific word](/en/syntax/tags-and-links) · [Share the result](/en/guide/delivery)
