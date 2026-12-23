# 命令行速查

以下命令针对 `cladogram@0.6.1-beta.15`。首次安装运行 `npm install -g cladogram@beta`。查看本机帮助和实际版本。

```sh
clado --version
clado --help
clado changelog
```

## 打开项目

```sh
clado start
clado start ./project-a ./project-b
clado init ./project-a
clado serve ./project-a --port=0 --mode=mindmap --theme=dark --json
clado serve ./project-a --agent=off
```

每行独立运行。先创建目录，再运行 `init`。端口 0 让系统选择可用端口。可用模式为 `cards`、`mindmap` 和 `doc`。指定入口时用相对文档根目录的 `--entry=route.md`。

## 导出与校验

```sh
clado build ./project-a --out ./review.html --strict
clado build ./project-a --split
```

`--strict` 将警告视作错误。`--split` 按文档分别交付。查看[模板与诊断](/syntax/templates-and-diagnostics)。

## 技能、插件与升级

```sh
clado install --list
clado install . --to agents --dry-run
clado plugin list ./project-a
clado plugin create demo.starter ./starter --kind ui
clado plugin install ./starter ./project-a
clado plugin remove demo.starter ./project-a
clado update --check
```

`clado install` 面向外部客户端的技能集成。`clado plugin install` 安装本地插件目录。要留在 Beta 通道，使用 `npm install -g cladogram@beta`。

命令行也会从插件的同级目录查找依赖。出现提示时按回车只装主插件，输入 `y` 一起安装。非交互模式默认只装主插件，使用 `clado plugin install ./starter ./project-a --with-dependencies` 可明确同意联动安装。
