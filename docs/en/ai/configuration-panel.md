# Global and workspace settings

On the home screen open the upper-left menu. On a canvas click the project name and select **打开设置**. Search to filter the navigation.

![专家档案 / Expert profile](/images/team.png)

## Global settings

| Group | Pages | Purpose |
|---|---|---|
| System | General, Models | Appearance, preferences, providers and defaults |
| Collaboration | Teams, Experts, Skills, Tools, Templates, Experience | Team templates, prompts, triggers and records |
| Extensions | Plugins and marketplace, Permissions | Packages and default permissions |
| Developer options | Bottom of sidebar | Advanced configuration and diagnostics |

Open **Collaboration → Teams → 官方内置预设开关** in full-screen settings. The master switch controls built-in experts, teams and templates. Disabling a preset globally or for the project removes it from pickers while preserving existing records. See [three ways to run a skill](/en/ai/peer-agents).

## Per-member models

Add the provider endpoint, credentials and model ID under **模型**. Click the context reading in the composer to select a model and reasoning effort for each member, or inherit defaults. Chat shows the highest known usage or a placeholder if no data exists.

![模型与上下文 / Models and context](/images/members.png)

Configure infinite context per model under **Settings → AI Models → Configured services → Model list → 详细参数**. After reserving required context, Clado summarizes older chat at 70% of the remaining budget by default. It keeps the last three full turns (adjustable from 1 to 20). Infinite mode still has a per-request context limit. Compaction summarizes older content and may lose details.

## Workspace settings

The chat gear opens the workbench. Manage the name, task handoff notifications and [memory scopes](/en/ai/memory-and-context) here.
