# Install, distribute and troubleshoot

**插件与市场** separates installed packages, browsing and sources. The guide lists only Clado’s own features and examples. An empty installed list is compatible with all seven protected built-ins being present.

![插件与市场 / Plugins and marketplace](/images/plugins.png)

## Install in the intended scope

```sh
clado plugin list ./playground --json
clado plugin install ./card-check ./playground
clado plugin list ./playground
clado serve ./playground
```

Place the manifest at the root of the supplied directory. Check the output path, ID, version and permissions. In the UI, review the source and any newly requested grants before installation. Packages generally live under project `.clado/plugins/` or workspace `.cladospace/plugins/`.

## Share a plugin

Distribute the manifest, entry files, definitions and necessary static assets. Use relative paths. Exclude credentials, caches, symlinks and dependency directories. Recipients should extract ZIP files and install the folder containing the manifest. Back up the old package and settings before an upgrade. Keep the ID stable, increment the three-part version and test removal and reinstallation in a scratch project.

Use `clado plugin search <keyword> --registry <path-or-url>` to search a specific index. An index entry does not guarantee installation, compatibility or safety.

## Troubleshooting

- **Validation fails**. Check v1 object versus v2 array syntax, field spelling, grant union and case-sensitive paths.
- **No button**. Verify the project, UI mount, current view and activation condition. Role-only and hook-only plugins have no button. Restart the service and refresh.
- **Empty view**. Check the entry path, SDK and CSP console messages. Launch inside the host and retain sandbox restrictions.
- **Stale settings**. Check defaults, types, scope, save state and subscriptions. Verify which copy you edited.
- **No selection**. Check both permission lists, the triggering action and empty-state handling. Keep access limited to the selection.

## Before release

Install in a new project, restart, open, change settings, switch themes and documents, close, remove and reinstall. Test empty data, long text, keyboard access and permission denial. UI code runs in an isolated scripts-only frame. Never require same-origin access or parent DOM access.
