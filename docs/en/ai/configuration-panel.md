# Global and workspace settings

On the home screen open the upper-left menu. On a canvas open the Clado menu and select **打开设置**. Search to filter the navigation.

## Connect one expert first

1. Open **AI 模型**. Pick a provider you already use. For a compatible endpoint, use the service URL and model ID provided by its operator. Put the key in the credentials field. Keep it out of chat, canvas text and screenshots.
2. Save, choose an available default model and open a test workspace without private files. Check which model the lead inherits in **模型与上下文**.
3. Ask “Restate the meeting time from this sentence, without tools. Meet at 09:00.” Check that the lead answers. This checks a basic request. It does not test tool access or file writes.
4. If the request fails, check provider, endpoint, key and model ID. If chat works but an action fails, [check tool access](/en/ai/tools-and-permissions) before changing models.

![专家档案 / Expert profile](/images/team.png)

## Global settings

| Group | Pages | Purpose |
|---|---|---|
| System | General, Models | Appearance, preferences, providers and defaults |
| Collaboration | Teams, Experts, Skills, Tools, Templates | Team templates, prompts, triggers and records |
| Extensions | Plugins and marketplace, Permissions | Packages and default permissions |
| Developer options | Bottom of sidebar | Advanced configuration and diagnostics |

Open **Collaboration → Teams → 官方内置预设开关** in full-screen settings. The master switch controls built-in experts, teams and templates. Disabling a preset globally or for the project removes it from pickers while preserving existing records. See [three ways to run a skill](/en/ai/peer-agents).

## Per-member models

Add the provider endpoint, credentials and model ID under **模型**. Click the context reading in the composer to select a model and reasoning effort for each member, or inherit defaults. Chat shows the highest known usage or a placeholder if no data exists.

![模型与上下文 / Models and context](/images/members.png)

Configure infinite context per model under **Settings → AI Models → Configured services → Model list → 详细参数**. After reserving required context, Clado summarizes older chat at 70% of the remaining budget by default. It keeps the last three full turns (adjustable from 1 to 20). Infinite mode still has a per-request context limit. Compaction summarizes older content and may lose details.

## Workspace settings

The chat gear opens the workbench. Manage the name, task handoff notifications and [memory scopes](/en/ai/memory-and-context) here.

## Where did the experience library go?

The 0.7 preview separates workspace memory and reusable expert experience. [Choose where to keep a fact or a method](/en/ai/memory-and-context).
