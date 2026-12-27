# 迁移与恢复

> **0.7 预览**　先用 `clado --help` 检查命令是否存在。准备[练习文件](/guide/getting-started)。恢复之后要打开工作副本核对正文。

## 先保护原件

先停写，保留原件和独立副本。以下命令都在同一个空的练习目录下运行。先创建 `project` 目录，运行 `clado init project`，把练习用的 `walk.md` 放在 `project/.clado/doc/`。**所有输出路径都要用尚不存在的新名字。** 按手头的材料选择一组操作。

### 我只有一份旧文档

```sh
clado snapshot project walk.md --json
clado snapshot project walk.md --out converted --backup legacy
clado snapshot legacy walk.md --restore --out rollback
clado snapshot rollback walk.md --out retry
```

第一行只检查磁盘。示例应有两张卡。存在歧义时先核对原文。比较 `converted` 与 `retry` 的 Markdown 和身份索引。此操作不包含浏览器草稿、资源和批注。

### 我要迁移工作区里的画布

```sh
clado canvas-migrate inspect project
```

读完清单，把下面的 `MIGRATION_ID` 换成上一步返回的 `migrationId`。检查后修改过来源就重新清点。示例使用默认备份名，实际以返回的 `backup` 路径为准。

```sh
clado canvas-migrate migrate project migrated MIGRATION_ID
clado canvas-migrate verify migrated.migration-backup
```

打开 `migrated` 检查。要退回旧格式时，下面第一行将旧内容恢复到 `old-copy`，迁移后的编辑另存到 `new-edits`。第二行仅供需要从迁移备份再试一次时使用。核对路径后才运行带 `confirm` 的命令。

```sh
clado canvas-migrate rollback migrated migrated.migration-backup old-copy new-edits confirm
clado canvas-migrate retry migrated.migration-backup again MIGRATION_ID
```

### 我要恢复私有库或完整工程

```sh
clado canvas-backup create migrated private-copy
clado canvas-backup verify private-copy
clado canvas-backup restore private-copy recovered confirm
```

只有验证通过才恢复。在 `recovered` 打开工作副本检查正文，磁盘上可能只有占位文档。若手头是完整工程包，单独运行 `clado snapshot-restore project.zip new-workspace`。恢复画布后还需另行核对原项目的代码、外部文件和服务配置。

如果校验失败，停止恢复，保留原目录、备份和报错。检查备份类型、来源版本和输出目录是否已存在。不要删除原件来腾出路径。
