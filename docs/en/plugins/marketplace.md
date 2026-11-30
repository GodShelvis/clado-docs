# Plugin Marketplace & Presentation Spec

Clado uses a **lightweight multi-source JSON registry** supporting official public indexes, private team registries, and local development directories—rendered uniformly inside the in-app Marketplace UI.

---

## 1. Multi-Source Configuration

Configure sources in `~/.clado/plugin-sources.json` or `<workspace>/.clado/plugin-sources.json` (official + private team + local path).

---

## 2. Standardized Registry Card Schema (`registryVersion: 2`)

Every plugin entry in `plugin-registry.json` conforms to a strict schema so Clado renders clean, uniform cards:
- `id`, `name`, `version`, `author`, `icon`
- `tagline` (≤ 60 chars plain text, no HTML)
- `kind` (`ui` | `tool` | `hybrid` | `executor`) & `instanceMode` (`singleton` | `multi`)
- `tags`, `screenshots` (1–3 preview images), `readmeUrl`
- `permissions` (auto-audited into `low` / `medium` / `high` badges), `tools`, `tarballUrl`, `sha256`

---

## 3. Unified Safe Detail Page

Clicking any marketplace card renders four standardized sections with **zero arbitrary third-party HTML/JS execution**:
1. **Header**: Icon, name, ID, version, author, risk badge, and One-Click Install / Upgrade / Uninstall.
2. **Screenshots & Safe Markdown**: Carousel of `screenshots` + sanitized `README.md`.
3. **Auto-Extracted Capabilities**: Exposed AI/MCP tools, declared keybindings, and mobile context slots.
4. **Permission Risk Audit**: Human-readable explanation of every requested permission before installation.

---

## 4. CLI & Endpoints

```bash
clado plugin list [workspace]
clado plugin create <pluginId> [dir] --kind ui|tool|executor
clado plugin install <dir-or-id> [workspace]
clado plugin remove <pluginId> [workspace]
clado plugin search [query] [--registry <path-or-url>]
```

Online endpoints: `GET /library/plugin-registry`, `POST /library/install-plugin`, `DELETE /library/install-plugin`.
