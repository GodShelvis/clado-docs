# Make your first canvas

Tell people where to meet on Saturday and where to go if it rains. You’ll make a file called `walk.html` that opens in a browser. **No model, API key or team is required.**

## Install and check your version

Install Node.js 22.19 or newer. Run these lines in a terminal. The npm package is `cladogram` and the command is `clado`.

```sh
node --version
npm install -g cladogram@beta
clado --version
clado --help
```

The `@beta` tag moves with releases. Keep your version number handy. Steps marked **0.7 preview** require a build that provides those controls. Check local help if a command is missing.

## Write two cards

In an empty folder, save the following as a plain UTF-8 file named `walk.md`. Check that the editor hasn’t added a trailing `.txt`.

```md
# Saturday walk

Meet at the south entrance of the library at 09:00 on Saturday. Check the [rain plan](#Rain) before leaving.

# Rain

Check the forecast at 08:00. If it rains, meet in the library lobby at the same time.
```

Each heading starts a card. Readers see `[rain plan]`. The destination `(#Rain)` connects the invitation to the second card.

## Build and check

Open a terminal in the same folder, run the command and open `walk.html` in a browser.

```sh
clado build walk.md --out walk.html
```

![Built with 0.6.1-beta.25. Saturday walk links to Rain](/images/walk-en.png)

1. In **Canvas**, follow the line from the invitation to the rain plan.
2. In **Mind map**, the two headings are peers. Heading depth describes structure while a link describes a reference.
3. In **Document**, read the entire notice. In `walk.md` change only `09:00` to `09:30`, save, rebuild and refresh. The forecast check should still say `08:00`.

## If something looks wrong

| Symptom | Check |
|---|---|
| Command missing | Reopen the terminal. Check Node, npm and the global npm executable directory on PATH |
| File missing | Run the command in the folder containing `walk.md` |
| Isolated cards or no line | Match the heading exactly, including case. Use `#Rain` here. Run `clado build walk.md --out walk.html --strict` for diagnostics |
| Missing document title | This example uses the first heading as the title. You can open the output |
| No chat | A static file is for reading. Run `clado start` to open the workbench |

[Edit one passage](/en/guide/edit-canvas) · [Work with a team](/en/guide/multi-workspace) · [Share the notice](/en/guide/delivery)
