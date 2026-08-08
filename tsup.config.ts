import { resolve } from 'node:path'
import { defineConfig } from 'tsup'

// 打成一个 ESM 入口 + 一份 .d.ts，React 保持 external。
// CSS 不走这里：Tailwind 类名要么由使用方自己的 Tailwind 编译（引 src/styles/globals.css），
// 要么用 npm run build:css 产出的预编译 dist/styles.css。
export default defineConfig({
  entry: { index: 'src/index.ts' },
  outDir: 'dist',
  format: ['esm'],
  dts: true,
  clean: true,
  treeshake: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  esbuildOptions(options) {
    options.alias = { '@': resolve(import.meta.dirname, 'src') }
  },
})
