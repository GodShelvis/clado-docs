# Canvas activity and workbench

Hover over an avatar on an active card to inspect the current action. Member status appears in chat. Open **工作台** at the lower left to verify actual changes.

![工作台 / Workbench](/images/workspace.png)

## Choose a panel

- **文件树** browses project files and opens text.
- **文件 Diff** compares added and removed lines.
- **执行检查器** shows execution records and tool results.
- **任务看板** tracks assignments and results.
- **工作区设置** controls conversation settings and project knowledge.

## Terminal

The default terminal supports `pwd`, `ls`, `cd`, `cat`, `clear` and `help`. Enable shell execution only for trusted local projects. Stop the original service first.

```sh
# macOS / Linux
CLADO_LOCAL_TERMINAL=1 clado start .
```

```powershell
# Windows PowerShell
$env:CLADO_LOCAL_TERMINAL = '1'
clado start .
# After stopping Clado
Remove-Item Env:CLADO_LOCAL_TERMINAL
```

Commands run with your account privileges. This is a line-based shell without a full interactive PTY. Shell access stays off in remote mode.
