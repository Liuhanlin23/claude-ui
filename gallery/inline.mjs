// 把 vite 产物（app.css + app.js）压成一段自包含 HTML，供发布成对外预览链接。
// 托管方（如 Claude Artifact）通常自行包裹 <!doctype>/<html>/<head>/<body>，故这里只输出片段。
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const here = import.meta.dirname
const dist = resolve(here, 'dist')
const out = process.argv[2] ?? resolve(here, 'gallery.html')

// 内联脚本里出现 "</script" 会提前闭合标签，转义掉。
const esc = (s) => s.replaceAll('</script', '<\\/script')

const css = readFileSync(resolve(dist, 'app.css'), 'utf8')
const js = readFileSync(resolve(dist, 'app.js'), 'utf8')

// 字体必须是 data URI —— 单文件 HTML 带不走外部 woff2（见 vite.config.mts 的 assetsInlineLimit）。
// 静默回退系统字体不易察觉，故在此硬校验。
const faces = (css.match(/@font-face/g) ?? []).length
const inlined = (css.match(/data:font\/woff2;base64/g) ?? []).length
if (faces === 0 || faces !== inlined) {
  throw new Error(`字体未全部内联：@font-face ${faces} 条，data URI ${inlined} 条`)
}

const html = `<title>Claude UI</title>
<style>
/* 外壳复位：Gallery 用 h-screen/w-screen 自撑满，外层不能再留边距或滚动条。 */
html, body { margin: 0; padding: 0; height: 100%; overflow: hidden; }
/* 宿主会在自己的主题底色上合成本页，body 透明就会借到宿主的底 —— React 挂载前的一帧
   会闪宿主色。取库自己的 token 兜底（main.tsx 已把 data-mode 钉在 :root）。 */
body { background: var(--bg-100); }
</style>
<style>${css}</style>
<div id="root"></div>
<script type="module">${esc(js)}</script>
`

writeFileSync(out, html)
console.log(`wrote ${out} (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB, 字体 ${inlined} 条已内联)`)
