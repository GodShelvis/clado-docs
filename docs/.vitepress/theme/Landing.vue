<script setup lang="ts">
import { withBase } from 'vitepress'
const props = defineProps<{ english?: boolean }>()
const path = (url: string) => withBase((props.english ? '/en/' : '/') + url)
const topics = [
  ['01', '只改一段话', '推迟集合时间，保留原来的地点。核对改动，再同步到文件。', 'Edit one passage', 'Move the meeting time, keep the location and check the saved file.', 'guide/edit-canvas'],
  ['02', '交给团队核实', '选工作区和负责人，提出要求，再逐项验收。', 'Ask a team to verify', 'Choose a workspace and lead, agree on the task and check the result.', 'guide/multi-workspace'],
  ['03', '把成果交出去', '让参加者打开就能读，让组织者拿到后能接着改。', 'Share your work', 'Give readers a copy to open and organizers a project they can edit.', 'guide/delivery'],
  ['04', '找回之前的工作', '分清旧文档、工程包和备份，在新目录里试恢复。', 'Recover earlier work', 'Identify your file or backup and restore it into a fresh folder.', 'reference/recovery'],
]
</script>

<template>
  <div class="manual">
    <header>
      <a class="version" :href="path('changelog')"><i />{{ english ? 'Release notes' : '发布记录' }}</a>
      <h1>{{ english ? 'Connect your ideas on a canvas' : '把资料连成一张画布' }}</h1>
      <p>{{ english ? 'Start with two cards. Edit a passage, ask a team to check the details and share a page anyone can open.' : '从两张卡片开始，自己改一段，交给团队核实，再分享一份能直接打开的网页。' }}</p>
      <div class="actions">
        <a :href="path('guide/getting-started')">{{ english ? 'Build your first canvas' : '做出第一张画布' }} <span>→</span></a>
        <a :href="path('plugins/development')">{{ english ? 'Build a plugin' : '开发插件' }}</a>
      </div>
    </header>
    <figure>
      <img class="light-only" :src="withBase('/images/canvas.png')" :alt="english ? 'Canvas and group chat' : '画布与群聊'" width="1440" height="900">
      <img class="dark-only" :src="withBase('/images/night.png')" :alt="english ? 'Canvas and group chat in dark mode' : '深色画布与群聊'" width="1440" height="900">
      <figcaption>{{ english ? 'Canvas and team chat · 0.6 interface' : '画布与团队对话 · 0.6 界面示例' }}</figcaption>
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
figcaption { text-align:center; color:var(--vp-c-text-2); font-size:13px; padding:6px 0 0; }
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
