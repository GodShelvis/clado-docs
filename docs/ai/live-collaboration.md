# 画布协作与工作台

卡片有人操作时，悬停头像查看当前动作。群聊上方可以查看成员状态。需要核实实际改动时，打开左下角 **工作台**。

![工作台 / Workbench](/images/workspace.png)

## 找对面板

- **文件树**：浏览项目并打开文本文件。
- **文件 Diff**：对照变更前后的内容，检查新增与删除行。
- **执行检查器**：检查执行记录和工具结果。
- **任务看板**：按任务查看负责成员和结果。
- **工作区设置**：管理当前群聊与工作区记忆。

## 终端

默认终端支持 `pwd`、`ls`、`cd`、`cat`、`clear` 和 `help`。只在信任本机项目时开启 Shell。先停止原服务，再从同一个终端启动。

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

命令使用当前账户权限。此入口不提供完整的交互式伪终端，远程模式不开放 Shell。
