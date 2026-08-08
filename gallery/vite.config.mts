import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const here = import.meta.dirname

// Gallery 单页构建。产物由 inline.mjs 压成单文件 HTML，用作对外预览链接。
export default defineConfig({
  root: here,
  base: './',
  resolve: {
    alias: { '@': resolve(here, '../src') },
  },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(here, 'dist'),
    emptyOutDir: true,
    // 全量内联：产物要压成单文件 HTML，字体若被拆成独立 woff2 就会随分发丢失
    // （静默回退系统字体，而衬线体正是这套系统的视觉签名）。12 个 woff2 共 213 kB。
    assetsInlineLimit: 10_000_000,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        entryFileNames: 'app.js',
        assetFileNames: 'app.[ext]',
      },
    },
  },
})
