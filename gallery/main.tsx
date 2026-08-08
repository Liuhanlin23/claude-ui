import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from '@/components/ui'
import Gallery from './src'
import './entry.css'

const host = document.getElementById('root')!

// 明暗必须落在 :root 上才有效：@theme 生成的 `--color-bg-100: var(--bg-100)` 声明在 :root，
// var() 替换就在那里完成，子元素继承到的已是替换后的字面色值 —— Gallery 把 data-mode 设在
// 自己的根 div 上，重定义 --bg-100 追不回来。这里把它镜像到 documentElement，顶栏切换即刻生效；
// 同时 :root 恒带 data-mode，也顺带屏蔽了 system.css 里 `:root:not([data-mode=light])` 的系统暗色兜底。
const syncMode = (): void => {
  const mode = host.querySelector('[data-mode]')?.getAttribute('data-mode')
  document.documentElement.dataset.mode = mode ?? 'light'
}
syncMode()
new MutationObserver(syncMode).observe(host, {
  attributes: true,
  attributeFilter: ['data-mode'],
  subtree: true,
  childList: true,
})

ReactDOM.createRoot(host).render(
  <React.StrictMode>
    <Gallery />
    <Toaster />
  </React.StrictMode>
)
