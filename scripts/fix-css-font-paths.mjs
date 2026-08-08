// Tailwind CLI 原样保留 fonts.css 里的 url()，而那些路径是相对 src/styles/ 写的。
// 产物落在 dist/styles.css 后，"../assets/fonts/" 会解析成 <pkg>/assets/fonts/，
// 但字体实际在 <pkg>/src/assets/fonts/ —— 12 个字体全 404，且会静默回退系统字体。
// 这里把它改写成相对 dist/ 的正确路径。
//
// 刻意不内联成 data URI：12 个字重共 213 kB，base64 后约 292 kB，会强制每个使用者
// 下载全部字重；保持外链则浏览器按需取用。
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const css = resolve(import.meta.dirname, '../dist/styles.css')
const src = readFileSync(css, 'utf8')

const FROM = '../assets/fonts/'
const TO = '../src/assets/fonts/'

const hits = src.split(FROM).length - 1
if (hits === 0) throw new Error(`dist/styles.css 里没有 "${FROM}"，fonts.css 的路径写法可能变了`)

writeFileSync(css, src.replaceAll(FROM, TO))
console.log(`fixed ${hits} font path(s) in dist/styles.css`)
