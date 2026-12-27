# Migrate or recover a canvas

> **0.7 preview** · Check `clado --help` before starting. Use [the sample file](/en/guide/getting-started) first.

## Protect the original

Stop writes and make an independent copy. In a clean folder create `project`, run `clado init project` and put `walk.md` in `project/.clado/doc/`. Run commands from the parent folder. **All output paths must be new.** Choose the procedure that matches what you have.

## A single legacy file

```sh
clado snapshot project walk.md --json
clado snapshot project walk.md --out converted --backup legacy
clado snapshot legacy walk.md --restore --out rollback
clado snapshot rollback walk.md --out retry
```

The first command inspects disk. Expect two cards. Resolve ambiguity before converting. Compare the Markdown and identity files in `converted` and `retry`. This procedure excludes unsaved browser edits, assets and annotations.

## A workspace of canvases

```sh
clado canvas-migrate inspect project
```

Review the inventory. Substitute the returned `migrationId` for `MIGRATION_ID` below. Inspect again if the source changes. Use the actual `backup` path if it differs from this example.

```sh
clado canvas-migrate migrate project migrated MIGRATION_ID
clado canvas-migrate verify migrated.migration-backup
```

Open `migrated` and check it. To roll back, the first command below restores the old format to `old-copy` and saves later edits separately in `new-edits`. The second command is optional, for retrying from the migration backup. Check paths before running commands with `confirm`.

```sh
clado canvas-migrate rollback migrated migrated.migration-backup old-copy new-edits confirm
clado canvas-migrate retry migrated.migration-backup again MIGRATION_ID
```

## Private library backup or full project ZIP

```sh
clado canvas-backup create migrated private-copy
clado canvas-backup verify private-copy
clado canvas-backup restore private-copy recovered confirm
```

Restore only after verification. Open the working copy in `recovered` to inspect the text. Disk files may be placeholders. For a **full project ZIP** use `clado snapshot-restore project.zip new-workspace` separately. Check project files, external resources and service settings separately.

If verification fails, stop and keep the originals, backup and error message. Check the backup type, source version and whether the destination exists. Never remove originals to free a destination path.
