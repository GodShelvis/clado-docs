# 第一次使用 Clado

从一个本地目录开始。只想看看画布时可以跳过模型设置。要让专家回复，需要先配置可用的模型。

## 安装与启动

请使用 Node.js 22.19 或更新版本。npm 包名为 `cladogram`，安装后运行 `clado`。本手册对应 **0.6.1-beta.4**。

```sh
node --version
npm install -g cladogram@beta
clado --version
clado start
```

打开终端输出的本机地址。默认端口为 4317，被占用时请以启动输出为准。保留终端进程，结束时按 Ctrl+C。

## 从目标开始

1. 在左栏点 **新建项目**，选择文件夹并命名。展开项目，点 **新建工作空间**，选择项目下的目录，或输入名称创建子目录。创建成功后会自动选中。首页标注上次使用的项目和工作空间。
2. 在中栏选已有团队，或点 **按目标自动组队**。生成阵容时会优先考虑已有专家。
3. 在右栏描述成果。例如「安排一条半日步行路线，列出时间表，再准备一条雨天路线」。通过 **配置模型** 填入提供商参数，确认可用模型后点 **查看团队阵容**。

![项目、团队与任务 / Project, team and task](/images/start.png)

## 确认阵容与第一条消息

检查团队名、成员职责、提示词和负责人。编辑本次分工后点 **开始工作**，目标会作为第一条群消息交给负责人。示例截图使用本地演示数据。

![确认阵容 / Lineup review](/images/lineup.png)

## 继续已有工作

展开项目，将鼠标移到工作空间一行再点 **直接进入**。这会恢复已有群聊，不会重发任务。若没有内容，可先试下面这个本地文件示例。

## 无模型体验

在一个新的终端中运行以下命令。用文本编辑器在 `walk/.clado/doc/route.md` 保存下方内容，再运行 `clado serve ./walk`。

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

在右上角切换[三种视图](/syntax/views-and-interactions)，观察标题如何形成卡片和分支。
