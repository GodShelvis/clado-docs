# 16-Directory Settings Center & Custom Role Schema

Clado consolidates every Pi 1.x runtime, provider, persona, extension, hook, permission, MCP, and workspace preference into a **5-Group · 16-Directory Settings Center** writing directly to `~/.pi/agent/`, `<workspace>/.pi/`, and `<workspace>/.clado/`, with live keyword search and Global (`User`) vs Project (`Project`) scope switching.

---

## 1. Settings Directories Overview

- **Workbench**: **General** (default `Enter` send hotkey, optional `Ctrl/⌘+Enter`), **Appearance** (light/dark liquid glass, compact density, card afterglow TTL `0/10/15/30/60s`, optional canvas widgets).
- **Models & Agents**:
  - **Providers**: 13+ presets + unlimited custom OpenAI/Anthropic/Google-compatible gateways, **per-model context window / max output / reasoning / vision settings**, connectivity probe, and full **disable / delete / restore** controls (including overriding env-backed providers like `ANTHROPIC_API_KEY`).
  - **Models & Runtime**: Default model, model allowlist, per-model thinking & compaction overrides, thinking budgets, transport (`auto`/`sse`/`websocket`), auto-compaction trigger slider (`50%–95%`), retry, and branch summary.
  - **Agents & Roles**: Manage built-in, plugin-bundled, workspace, and global personas with dedicated models, thinking levels, tool allow/deny lists, and JSON import/export.
- **Context & Extensions**: **Memory & Rules** (global/project `AGENTS.md`, `.clado/rules/*.md`, platform context), **Skills** (`SKILL.md`), **Slash Commands** (`/prompts`), **Lifecycle Hooks** (`PreToolUse`/`PostToolUse`/etc.), **Permissions & Safety** (`full-access`/`workspace-write`/`ask-before-write`/`read-only` + `Allow`/`Ask`/`Deny` + `shellEnvExclude`), **MCP Services** (unified view across global/project/root `.mcp.json`/plugin-bundled/extension-registered servers + 1-click import from Claude Code, Cursor & Codex), and **Plugins & Local Market**.
- **Workspace & Automation**: **Automations** (`.clado/automations.json`), **Archive & Sessions** (Markdown/JSON export, snapshot rollback, cleanup), and **Projects & Workspaces**.
- **System**: **Raw Config & Doctor Diagnostics**.

---

## 2. Custom Roles / Agents Discovery & Schema

Clado enforces clean conceptual boundaries:
- **Roles / Agents**: First-class system personas on par with built-in `architect`.
- **Slash Commands (`/prompts`)**: Manual prompt templates (`prompts/*.md`, **never** mixed into the role registry).
- **Skills**: Passive knowledge packages (`SKILL.md`).
- **MCP & Hooks**: External tool servers and lifecycle interceptors.

### Discovery Order (Lowest → Highest Priority; Same `id` Overrides)

1. **Built-in**: `architect`, `engineer`, `qa`, `archivist`.
2. **Installed Clado Plugins & Pi Packages**:
   - `<pkg>/clado-role.json`, `roles.json`, `agents.json`
   - `<pkg>/roles/*.{json,md}`, `<pkg>/agents/*.{json,md}`
3. **Workspace-Level (Git-trackable)**:
   - `<workspace>/.clado/roles.json`, `<workspace>/.pi/roles.json`
   - `<workspace>/.clado/roles/*.{json,md}`, `<workspace>/.clado/agents/*.{json,md}`
   - `<workspace>/.pi/agents/*.{json,md}`, `<workspace>/.claude/agents/*.{json,md}`
4. **Global User-Level**:
   - `~/.pi/agent/agents/*.{json,md}`
   - `~/.pi/agent/clado-roles.json`

> **Strict `roleId` Validation**: Passing an unknown `roleId` to `clado_session_open`, `clado_session_send`, or session creation throws an explicit error listing all available roles instead of silently falling back to `architect`.

### JSON Schema Fields

Supports a single object, an array of objects, or `{ "roles": [...] }` / `{ "agents": [...] }`:

| Field | Type | Required | Limit / Enum | Description |
| --- | --- | --- | --- | --- |
| `id` | `string` | No (auto-slugged from `name`) | ≤ 48 chars | Unique role identifier (e.g., `security-auditor`) |
| `name` | `string` | **Yes** | ≤ 48 chars | Display name |
| `phase` | `string` | No (default `自定义`) | ≤ 24 chars | Phase badge label |
| `tone` | `string` | No (default `sky`) | `sky` \| `emerald` \| `violet` \| `amber` | Pill & card presence color |
| `description` | `string` | No | ≤ 400 chars | Short one-line summary |
| `systemPrompt` | `string` | No (alias `prompt`) | **≤ 64,000 chars** | Role system prompt (platform tools are auto-injected by Clado) |
| `model` | `string` | No | ≤ 120 chars | Dedicated model (`provider/model`) |
| `thinkingLevel` | `string` | No | `off` \| `minimal` \| `low` \| `medium` \| `high` \| `xhigh` \| `max` | Dedicated thinking level |
| `tools` | `string[]` | No | Tool names | Allowlist (when non-empty, restricts available tools) |
| `disabledTools` | `string[]` | No | Tool names | Denylist (e.g., `["bash", "write", "edit"]`) |

### Markdown + YAML Frontmatter Example (`.clado/agents/security-auditor.md`)

```markdown
---
id: security-auditor
name: Security Auditor
phase: Security Review
tone: amber
description: Read-only auditor for auth boundaries, injections, and secret leaks
model: anthropic/claude-sonnet-5-5
thinkingLevel: high
disabledTools: [write, edit]
---

You are a security auditor reviewing architecture and code changes...
```
