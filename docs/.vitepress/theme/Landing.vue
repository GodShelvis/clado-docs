<script setup lang="ts">
import { withBase } from 'vitepress'
const props = defineProps<{ english?: boolean }>()
const path = (url: string) => withBase((props.english ? '/en/' : '/') + url)
const topics = [
  ['01', '从项目到工作区', '从空目录创建工作区，选择负责人，发出第一条消息。', 'Your first workspace', 'Start in an empty folder, choose a lead and send your first message.', 'guide/getting-started'],
  ['02', '读懂三种视图', '用同一份 Markdown 查看卡片引用、标题层级和原文。', 'Three views', 'Explore references, heading structure and the original document.', 'syntax/views-and-interactions'],
  ['03', '配置专家与团队', '分配技能、模型和连接器，管理不同范围的记忆。', 'Build a team', 'Assign skills, models and connectors. Decide where to keep shared knowledge.', 'ai/configuration-panel'],
  ['04', '开发第一个插件', '从两个文件开始，做一个可以在卡片里勾选的清单。', 'Build a plugin', 'Use two files to create a working checklist inside a card.', 'plugins/development'],
]
</script>

<template>
  <div class="manual">
    <header>
      <a class="version" :href="path('changelog')"><i />0.6.1-beta.1</a>
      <h1>{{ english ? 'A canvas for your team’s work' : '一张画布，和团队一起工作' }}</h1>
      <p>{{ english ? 'Organize local Markdown, follow the work in chat and extend Clado with plugins.' : '用 Markdown 整理资料，在群聊里分配任务，用插件扩展工作区。' }}</p>
      <div class="actions">
        <a :href="path('guide/getting-started')">{{ english ? 'Get started' : '快速开始' }} <span>→</span></a>
        <a :href="path('plugins/development')">{{ english ? 'Build a plugin' : '开发插件' }}</a>
      </div>
    </header>
    <figure>
      <img class="light-only" :src="withBase('/images/canvas.png')" :alt="english ? 'Canvas and group chat' : '画布与群聊'" width="1440" height="900">
      <img class="dark-only" :src="withBase('/images/night.png')" :alt="english ? 'Canvas and group chat in dark mode' : '深色画布与群聊'" width="1440" height="900">
    </figure>
    <nav :aria-label="english ? 'Guides' : '使用指南'">
      <a v-for="row in topics" :key="row[0]" :href="path(row[5])"><small>{{ row[0] }}</small>
        <h2>{{ row[english ? 3 : 1] }} <span>↗</span></h2><p>{{ row[english ? 4 : 2] }}</p>
      </a>
    </nav>
  </div>
</template>

<style scoped>
.manual { margin: auto; padding: 64px 24px 88px; background: radial-gradient(var(--dot) 1px, transparent 1px) 50% 0/20px 20px; }
header { text-align: center; margin: auto; max-width: 980px; }
.version { display: inline-flex; align-items: center; gap: 10px; background: var(--vp-c-bg); padding: 6px 13px; font: 12px/1.45 var(--vp-font-family-mono); border: 1px solid var(--vp-c-divider); border-radius: 24px; }
i { background: var(--vp-c-brand-1); width: 6px; height: 6px; }
h1 { font-weight: 700; font-size: clamp(32px, 4.5vw, 62px); line-height: 1.22; letter-spacing: -.045em; margin: 21px auto 16px; text-wrap: balance; }
p { margin: 0; color: var(--vp-c-text-2); font-size: 17px; line-height: 1.75; }
.actions { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin:28px auto 46px; }
.actions a { background:var(--vp-c-bg); border:1px solid var(--vp-c-divider); padding:11px 23px; font-size:15px; border-radius:12px; font-weight:600; }
.actions a:first-child { background:var(--vp-c-brand-3); color:var(--vp-button-brand-text); border-color:transparent; }
.actions span { margin-left:10px; }
figure, nav { max-width:1080px; margin:auto; }
figure { padding:7px; background:var(--vp-c-bg-elv); border:1px solid var(--vp-c-divider); border-radius:24px; box-shadow:0 16px 64px #16284119; }
figure img { border-radius:17px; width:100%; height:auto; }
.dark-only,html.dark .light-only {display:none}
html.dark .dark-only {display:block}
nav { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:34px; }
nav a { border-radius:16px; padding:26px; background:var(--vp-c-bg); border:1px solid var(--vp-c-divider); }
nav a:hover,.actions a:hover { border-color:var(--vp-c-brand-1) }
small { font:13px var(--vp-font-family-mono); color:var(--vp-c-brand-1) }
h2 { margin:12px 0 8px; font-size:20px; font-weight:600; }
h2 span {float:right;color:var(--vp-c-text-2)}
nav p { font-size:15px }
@media(max-width:680px){.manual{padding:40px 16px}nav{grid-template-columns:1fr}.actions a{padding:10px 17px}p{font-size:15px}figure{padding:3px;border-radius:14px}figure img{border-radius:10px}}
</style>
