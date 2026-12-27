# Tasks, proposals and review

## Find the owner

Open **任务** in chat or **工作台 → 任务看板** to check assignments, status and delivery. Click a member to filter their conversation. The avatar ring measures context usage. Track work in the task panel.

## Handoff and nudging

For example, Lin delegates a source check to Nan. With completion nudges enabled in workspace settings, finishing the task can wake Lin to review the result. Double-click an avatar to nudge someone yourself. Use `@` with a written request for detailed instructions.

## Questions and proposals

Questions request a missing choice or piece of text. Proposals present a longer plan. Review scope, outputs and risk before approval or revision. If an approved operation fails, inspect its state before trying again.

## Review one result at a time · 0.7 preview

A quick question can be answered directly. Once you approve a proposal, check the resulting work separately in the workbench.

1. Before approval, ask for two checkable items, a route and a verified rain location. Read the scope and sources.
2. After delivery, open the results. Select just the route and choose **通过验收** if it is ready. Leaving the list unchecked can accept all remaining items.
3. Select the rain plan and choose **退回修改**. Say “Saturday lobby hours have no source. Verify them or mark them pending.” Check that the route remains accepted.
4. If the canvas changed, open **对比画布变化**. Read revised terms before **批准修订**. Check the revised result after delivery.

## One skill, three ways to run it

Try `/skill:create-skill Create a daily-brief skill summarizing decisions, owners and unresolved questions. Mark missing owners as unknown.` Review the proposed `SKILL.md` before saving. If the assistant cannot write it, save the reviewed content under `.clado/skills/daily-brief/SKILL.md` in the project root. Check **Settings → Collaboration → Skills (技能库)**.

1. **Manual command.** Leave both permissions off. Send `/skill:daily-brief Summarize today’s discussion` and check the result.
2. **Expert choice.** Enable **允许自主调用** and assign the skill to the expert under **专家**. Only then does the expert see its description in context. The body loads on use.
3. **Scheduled rule.** Enable **允许定时调用**. In the target workspace, open **触发方式**, select `daily-brief`, choose an interval of 1–1440 minutes and a member, and click **添加触发**. Test once before leaving it active. The service must be running and calls may incur charges.

The switches are independent. Scheduling alone keeps the description out of the expert’s context. You can also trigger by event or turn count. Pause or remove the rule when done.

![触发方式 / Triggers](/images/skills.png)
