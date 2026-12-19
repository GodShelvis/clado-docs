# 通过 MCP 连接画布

`clado start` 和 `clado serve` 提供 Streamable HTTP MCP。复制当前项目启动时打印的地址，通常形如 `http://127.0.0.1:4317/mcp`。不同项目可能使用不同端口。

## 从读取开始

选择支持 HTTP 的客户端，填写服务地址。先列出工具并读取其输入 Schema。调用 `clado_workspace` 时把示例路径换成工作区绝对路径。

```json
{"action":"inspect","workspace":"/absolute/path/to/project"}
```

## 工具选择

- `clado_documents`、`clado_nodes`、`clado_links` 读取或修改文档、节点与链接。
- `clado_templates` 管理模板，`clado_batch` 组合操作。提交前先用 `dryRun` 预演支持的批量请求。
- `clado_capabilities` 查询插件能力，`clado_screenshot` 需要可用的画布视图。
- 启用助手服务时可查询 `clado_sessions` 和 `clado_automations`。实际能力以当前服务的工具清单为准。

## 权限与冲突

优先使用本机服务。远程服务开启鉴权时通过客户端安全的凭据配置传递 Bearer 令牌。使用写入工具前读取最新版本，发生冲突后重新读取并比较目标卡片。不要把令牌放入文档或公开链接。
