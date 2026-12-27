import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';

const zhSidebar = [
  {
    text: '开始使用',
    collapsed: false,
    items: [
      { text: '选一个起点', link: '/guide/what-is-clado' },
      { text: '做出第一张画布', link: '/guide/getting-started' },
      { text: '只改选中的一段', link: '/guide/edit-canvas' },
      { text: '项目、工作区和画布', link: '/guide/multi-workspace' },
      { text: '把成果交给别人', link: '/guide/delivery' },
      { text: '本地文件与运行方式', link: '/core/what-is-core' },
      { text: '窄屏与触控', link: '/guide/mobile-and-gestures' },
    ],
  },
  {
    text: '视图、语法与连线',
    collapsed: false,
    items: [
      { text: '三大视图与画布交互', link: '/syntax/views-and-interactions' },
      { text: 'Markdown 画布规范', link: '/syntax/markdown-canvas' },
      { text: '统一语义 Tag 与精准连线', link: '/syntax/tags-and-links' },
      { text: '模板继承与诊断校验', link: '/syntax/templates-and-diagnostics' },
    ],
  },
  {
    text: '团队协作',
    collapsed: false,
    items: [
      { text: '群聊与专家状态', link: '/ai/vertical-agent' },
      { text: '团队、阵容与负责人', link: '/ai/modes-and-workflow' },
      { text: '工作区记忆与专家经验', link: '/ai/memory-and-context' },
      { text: '任务、提案与验收', link: '/ai/peer-agents' },
      { text: '工具库与权限', link: '/ai/tools-and-permissions' },
      { text: '全局设置与工作区设置', link: '/ai/configuration-panel' },
      { text: '画布协作与工作台', link: '/ai/live-collaboration' },
      { text: '通过 MCP 连接画布', link: '/ai/mcp-protocol' },
    ],
  },
  {
    text: '插件开发',
    collapsed: false,
    items: [
      { text: '内置功能与插件开发', link: '/plugins/overview' },
      { text: '标志与快捷菜单', link: '/plugins/brand' },
      { text: '视图切换器', link: '/plugins/view-controls' },
      { text: '画布切换器', link: '/plugins/directory' },
      { text: '群聊与助手', link: '/plugins/agent' },
      { text: '从零开发卡片核对插件', link: '/plugins/development' },
      { text: '清单、挂载点与资源包', link: '/plugins/manifest' },
      { text: '设置表单与 Web SDK', link: '/plugins/sdk' },
      { text: '安装、分发与排错', link: '/plugins/marketplace' },
    ],
  },
  {
    text: '参考与演进',
    collapsed: false,
    items: [
      { text: 'CLI 命令速查', link: '/reference/cli' },
      { text: '迁移与恢复', link: '/reference/recovery' },
      { text: '源码与模块地图', link: '/reference/architecture' },
      { text: '版本更新日志', link: '/changelog' },
    ],
  },
];

const enSidebar = [
  {
    text: 'Getting Started',
    collapsed: false,
    items: [
      { text: 'Choose a starting point', link: '/en/guide/what-is-clado' },
      { text: 'Build your first canvas', link: '/en/guide/getting-started' },
      { text: 'Edit one passage', link: '/en/guide/edit-canvas' },
      { text: 'Projects, workspaces and canvases', link: '/en/guide/multi-workspace' },
      { text: 'Share the result', link: '/en/guide/delivery' },
      { text: 'Local files and runtime', link: '/en/core/what-is-core' },
      { text: 'Narrow windows and touch', link: '/en/guide/mobile-and-gestures' },
    ],
  },
  {
    text: 'Views, Syntax & Linking',
    collapsed: false,
    items: [
      { text: 'Three Views & Interactions', link: '/en/syntax/views-and-interactions' },
      { text: 'Markdown Canvas Spec', link: '/en/syntax/markdown-canvas' },
      { text: 'Semantic Tags & Precision Links', link: '/en/syntax/tags-and-links' },
      { text: 'Templates & Diagnostics', link: '/en/syntax/templates-and-diagnostics' },
    ],
  },
  {
    text: 'Teamwork',
    collapsed: false,
    items: [
      { text: 'Chat and expert status', link: '/en/ai/vertical-agent' },
      { text: 'Teams, lineups and the lead', link: '/en/ai/modes-and-workflow' },
      { text: 'Workspace memory and expert experience', link: '/en/ai/memory-and-context' },
      { text: 'Tasks, proposals and review', link: '/en/ai/peer-agents' },
      { text: 'Tool library and permissions', link: '/en/ai/tools-and-permissions' },
      { text: 'Global and workspace settings', link: '/en/ai/configuration-panel' },
      { text: 'Canvas activity and workbench', link: '/en/ai/live-collaboration' },
      { text: 'Connect over MCP', link: '/en/ai/mcp-protocol' },
    ],
  },
  {
    text: 'Plugin development',
    collapsed: false,
    items: [
      { text: 'Built-ins and plugin development', link: '/en/plugins/overview' },
      { text: 'Brand and shortcuts', link: '/en/plugins/brand' },
      { text: 'View switcher', link: '/en/plugins/view-controls' },
      { text: 'Canvas picker', link: '/en/plugins/directory' },
      { text: 'Chat and assistants', link: '/en/plugins/agent' },
      { text: 'Build a card checklist from scratch', link: '/en/plugins/development' },
      { text: 'Manifests and slots', link: '/en/plugins/manifest' },
      { text: 'Settings and SDK', link: '/en/plugins/sdk' },
      { text: 'Install, distribute and troubleshoot', link: '/en/plugins/marketplace' },
    ],
  },
  {
    text: 'Reference',
    collapsed: false,
    items: [
      { text: 'CLI Reference', link: '/en/reference/cli' },
      { text: 'Migration and recovery', link: '/en/reference/recovery' },
      { text: 'Source and module map', link: '/en/reference/architecture' },
      { text: 'Changelog', link: '/en/changelog' },
    ],
  },
];

export default withMermaid(
  defineConfig({
    base: '/clado-docs/',
    title: 'Clado',
    description: '本地 Markdown 画布、团队协作与插件开发',
    cleanUrls: true,
    lastUpdated: true,
    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/clado-docs/logo.svg' }],
      ['meta', { name: 'theme-color', content: '#2563eb' }],
    ],

    locales: {
      root: {
        label: '简体中文',
        lang: 'zh-CN',
        title: 'Clado',
        description: '从两张卡片开始，学习修改画布、与团队协作和交付成果。',
        themeConfig: {
          nav: [
            { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
            { text: '本地文件', link: '/core/what-is-core', activeMatch: '/core/' },
            { text: '语法与连线', link: '/syntax/tags-and-links', activeMatch: '/syntax/' },
            { text: '团队协作', link: '/ai/vertical-agent', activeMatch: '/ai/' },
            { text: '插件开发', link: '/plugins/overview', activeMatch: '/plugins/' },
            { text: '参考', link: '/reference/cli', activeMatch: '/reference/' },
            { text: '发布记录', link: '/changelog' },
          ],
          sidebar: zhSidebar,
          outline: { level: [2, 3], label: '本页目录' },
          docFooter: { prev: '上一页', next: '下一页' },
          darkModeSwitchLabel: '主题外观',
          lightModeSwitchTitle: '切换到浅色模式',
          darkModeSwitchTitle: '切换到深色模式',
          sidebarMenuLabel: '章节目录',
          returnToTopLabel: '回到顶部',
          lastUpdated: { text: '最后更新于' },
          footer: {
            message: '用 Markdown 记录内容，用画布梳理关系',
            copyright: 'Copyright © 2026 Clado (cladogram)',
          },
        },
      },
      en: {
        label: 'English',
        lang: 'en-US',
        link: '/en/',
        title: 'Clado',
        description: 'Build a canvas, edit a passage, work with a team and share the result.',
        themeConfig: {
          nav: [
            { text: 'Guide', link: '/en/guide/getting-started', activeMatch: '/en/guide/' },
            { text: 'Local files', link: '/en/core/what-is-core', activeMatch: '/en/core/' },
            { text: 'Syntax & Links', link: '/en/syntax/tags-and-links', activeMatch: '/en/syntax/' },
            { text: 'Teams', link: '/en/ai/vertical-agent', activeMatch: '/en/ai/' },
            { text: 'Plugins', link: '/en/plugins/overview', activeMatch: '/en/plugins/' },
            { text: 'Reference', link: '/en/reference/cli', activeMatch: '/en/reference/' },
            { text: 'Releases', link: '/en/changelog' },
          ],
          sidebar: enSidebar,
          outline: { level: [2, 3], label: 'On this page' },
          docFooter: { prev: 'Previous page', next: 'Next page' },
          footer: {
            message: 'Plain Markdown as the Single Source of Truth.',
            copyright: 'Copyright © 2026 Clado (cladogram)',
          },
        },
      },
    },

    themeConfig: {
      logo: '/logo.svg',
      siteTitle: 'Clado',
      socialLinks: [
        { icon: 'github', link: 'https://github.com/GodShelvis/clado-docs' },
        { icon: 'npm', link: 'https://www.npmjs.com/package/cladogram' },
      ],
      search: {
        provider: 'local',
        options: {
          locales: {
            root: {
              translations: {
                button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
                modal: {
                  noResultsText: '没有找到相关内容',
                  resetButtonTitle: '清除查询条件',
                  footer: {
                    selectText: '选择',
                    navigateText: '切换',
                    closeText: '关闭',
                  },
                },
              },
            },
          },
        },
      },
    },

    mermaid: {
      theme: 'neutral',
    },
  })
);
