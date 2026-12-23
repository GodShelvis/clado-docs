# Your first workspace

Start with a local folder. Reading a canvas requires no model. Set up a provider before asking the team to respond.

## Install and launch

Use Node.js 22.19 or later. Install the npm package `cladogram` and run the `clado` command. This guide covers **0.6.1-beta.15**.

```sh
node --version
npm install -g cladogram@beta
clado --version
clado start
```

Open the local URL printed in the terminal. The default port is 4317. Keep the process running and press Ctrl+C to stop it.

## Start with a goal

1. In the left column select **新建项目**, choose a folder and name it. Expand the project and choose **新建工作空间**. Pick a folder inside the project or enter a new subfolder name. Clado selects the new workspace and marks the last project and workspace you used.
2. Choose a saved team or **按目标自动组队** to generate one from the goal, giving priority to existing experts.
3. Describe a deliverable such as a half-day walk with a timetable and a rainy-day alternative. Use **配置模型** to configure a provider, select a model and click **查看团队阵容**.

![项目、团队与任务 / Project, team and task](/images/start.png)

## Confirm the lineup and first message

Review the team name, roles, prompts and lead. Click **开始工作** to send the goal to the lead as the first group message. The screenshots use local demonstration data.

![确认阵容 / Lineup review](/images/lineup.png)

## Check members and pending decisions

The crown identifies the lead. Each avatar ring shows context usage. Hover to see the model, usage and activity. Gold question cards wait for your reply. Proposals wait for your decision. Neither expires automatically. Use Stop to cancel the run.

Answered cards stay in the original reply. In the workbench, open the task board and choose **方案与结果** to review proposals and results. On an approved proposal, choose **新建关联任务** to draft a linked task. Check existing links, the assignee and the notes before creating it.

Use **共享经验** to share a reusable conclusion with a selected scope. Global sharing requires manual confirmation. Use the experience library in Settings to find and manage saved entries.

Open the workbench at bottom left. Filter files in expanded folders and click a file to open a tab. Switch between unified and side-by-side diffs when reviewing changes.

## Resume work

Expand a project, hover over a workspace and click **直接进入** next to the workspace. This restores the conversation without sending the goal again. For an empty workspace, try the following example separately.

## Try the canvas without a model

Run the commands in a new terminal. Save the Markdown below as `walk/.clado/doc/route.md`, then run `clado serve ./walk`.

```sh
mkdir walk
clado init ./walk
```

```md
# Weekend walk

See the [rain plan](Rain).

## Station

Meet at two.

# Rain

Meet inside the bookshop.
```

Switch [views](/en/syntax/views-and-interactions) in the upper right to see how headings become cards and branches.
