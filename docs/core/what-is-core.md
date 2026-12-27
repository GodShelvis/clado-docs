# 本地文件与运行方式

项目文件、界面和模型可以分开使用。在本地阅读和构建画布无需模型。聊天时，配置的模型服务会收到完成任务所需的上下文，使用外部服务前请核对发送范围。

## 目录结构

```text
project/
  AGENTS.md
  .clado/
    doc/
    templates/
    plugins/
  walk/
    .cladospace/
      space.json
      doc/
```

这是常见布局，实际文档目录以本地配置为准。项目根指令可以跨工作区使用。工作区的聊天、任务和文档各自保存。模型、凭据等全局配置位于用户目录 `~/.clado/agent/`。

## 三种启动方式

`clado start` 用于项目协作，`clado serve` 用于打开已有目录，`clado build` 用于导出静态 HTML。离线交付文件不会启动本机工作台、对话和插件服务。查看[命令速查](/reference/cli)。

## 0.7 预览要多看一步

工作副本可能比磁盘 Markdown 更新。发文件前[在两种视图中核对同一句话](/guide/edit-canvas)。要保留尚未同步的内容，先[验证私有库备份](/reference/recovery)。另行保管原项目文件与配置。
