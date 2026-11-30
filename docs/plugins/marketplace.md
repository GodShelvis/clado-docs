# 插件市场与统一展示规范

Clado 采用**轻量无后端多源 JSON 索引架构**：用户可以在界面或工作区配置多个插件源（官方公开源、企业内网私有源、本地测试目录），并在「插件管理 → 插件市场」中以统一视觉规范浏览、审计与一键安装。

---

## 一、多源配置机制

支持在 `~/.clado/plugin-sources.json`（用户全局）或 `<工作区>/.clado/plugin-sources.json`（项目级）挂载多个插件源：

```json
{
  "sources": [
    { "id": "official", "name": "Clado 官方源", "url": "https://registry.clado.dev/index.json" },
    { "id": "team", "name": "研发团队私有源", "url": "https://git.internal.corp/clado/plugin-registry.json" },
    { "id": "local", "name": "本机开发目录", "path": "~/clado-plugins/registry.json" }
  ]
}
```

---

## 二、市场索引格式规范（列表卡片统一渲染）

为了保证市场中所有插件卡片风格统一、信息齐备且可检索，源索引 `plugin-registry.json` 中的每个条目必须遵循强 Schema 规范：

```json
{
  "registryVersion": 2,
  "name": "Clado Official Registry",
  "plugins": [
    {
      "id": "acme.sticky",
      "name": "画布便签",
      "version": "1.2.0",
      "author": "Clado Labs",
      "icon": "https://registry.clado.dev/icons/sticky.svg",
      "tagline": "在画布任意位置贴多张便签，支持多选并让 AI 单个或批量读取修改。",
      "kind": "hybrid",
      "instanceMode": "multi",
      "tags": ["便签", "多实例", "协作"],
      "screenshots": [
        "https://registry.clado.dev/shots/sticky-light.png"
      ],
      "readmeUrl": "https://registry.clado.dev/readmes/acme.sticky.md",
      "engines": { "clado": "^0.6.0" },
      "permissions": [
        "ui.mount:canvas-object",
        "canvas.selection.participate",
        "objects.storage.own"
      ],
      "tools": ["list_instances", "read_instance", "create_instance", "update_instance"],
      "tarballUrl": "https://registry.clado.dev/pkgs/acme.sticky-1.2.0.tgz",
      "sha256": "..."
    }
  ]
}
```

### 字段渲染约束
| 字段 | 约束 | 市场列表卡片呈现方式 |
| --- | --- | --- |
| `icon` | SVG / PNG URL（缺省用默认几何图标） | 左侧 `38×38px` 毛玻璃圆角图标位 |
| `name` + `kind` / `instanceMode` | `ui` / `tool` / `hybrid` / `executor` + `multi` | 标题行配语义能力标签（如 `画布多实例`、`纯工具`、`视图 + 工具`） |
| `tagline` | ≤ 60 字纯文本，禁止 HTML | 两行截断一句话卖点说明 |
| `permissions` | 白名单权限数组 | 经内核审计后自动显示 <span class="demo-tag green">low</span> / <span class="demo-tag amber">medium</span> / <span class="demo-tag red">high</span> 风险徽章 |
| `screenshots` | 1–3 张静态图 URL | 详情页顶部横向预览画廊 |
| `readmeUrl` / 包内 `README.md` | 标准 Markdown | 详情页安全 Markdown 渲染区（**严格过滤任意内联 HTML 与脚本**） |

---

## 三、插件详情页统一渲染结构

点开任意市场插件后，Clado 按固定 4 段结构自动渲染详情页（开发者只需提供 `clado-plugin.json` + 标准 `README.md`）：

1. **顶部概要卡**：图标、名称、ID、版本号、作者、风险等级徽章与 **一键安装 / 升级 / 卸载** 按钮；
2. **截图与安全介绍区**：轮播展示 `screenshots`，下方以安全 Markdown 渲染 `README.md`（建议包含：功能亮点、典型用法、配置说明）；
3. **能力与触发清单（自动提取自 Manifest）**：明文列出暴露给 AI / MCP 的工具列表、声明的快捷键与移动端上下文入口；
4. **权限风险审计卡**：逐条以中文说明每项权限的实际影响范围，安装高风险（如 `executor.spawn`）或中风险权限插件前必须经用户二次确认。

---

## 四、权限分级风险审计

| 风险级别 | 覆盖权限 | 典型影响范围 |
| :---: | --- | --- |
| <span class="demo-tag green">low</span> | `ui.mount:*`、`canvas.*.read`、`canvas.selection.participate`、`contextmenu.subtarget`、`objects.storage.own` | 仅在隔离沙箱展示界面、读写自身实例数据或参与选区与右键/长按菜单 |
| <span class="demo-tag amber">medium</span> | `capability.call:*`、`exposeToAgent: true`、`network.tunnel` | 跨插件能力调用、向 AI 暴露受 Schema 约束的动作或开启受控网络隧道 |
| <span class="demo-tag red">high</span> | `executor.spawn`（ACP 执行器） | 按用户显式派单启动本机外部 Coding Agent 进程 |

::: danger 不可逾越的安全红线
1. 任何插件源中的条目若伪造 `clado.*` 命名空间，索引加载器会直接过滤并拒绝安装。
2. 市场详情页绝不执行第三方插件提供的任意 HTML / JS，所有介绍文本统一走安全 Markdown 渲染。
3. 远程安装包校验 `sha256` 摘要与 SemVer 兼容性，校验不通过立即中止安装。
:::

---

## 五、`clado plugin` 命令行速查与在线端点

```bash
# 列出内置插件与当前工作区已安装外部插件（含风险评级）
clado plugin list [工作区]

# 生成插件脚手架（支持 ui / tool / executor）
clado plugin create <pluginId> [输出目录] --kind ui|tool|executor

# 审计并安全安装到本地工作区
clado plugin install <本地目录或市场ID> [工作区]

# 卸载外部插件（严格拒绝卸载 clado.*）
clado plugin remove <pluginId> [工作区]

# 跨源检索插件市场
clado plugin search [关键词] [--registry <本地路径或URL>]
```

在线预览服务暴露的标准端点：
- `GET /library/plugin-registry?source=<源ID>&q=<关键词>&kind=<类型>`：多源检索与权限审计；
- `POST /library/install-plugin`：按市场源或本地目录完成校验与安装；
- `DELETE /library/install-plugin?id=<pluginId>`：安全卸载外部插件。
