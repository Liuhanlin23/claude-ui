# Claude UI

[English](README.md) · **简体中文**

基于 [Radix](https://www.radix-ui.com/) 无样式基元与 Tailwind v4 的 React 组件库，暖中性色调，
配三层设计 token 体系。

> **与 Anthropic 无关联。** "Claude" 是 Anthropic PBC 的注册商标。本项目是独立的非官方组件库，
> 视觉语言受 claude.ai 启发，未获其背书，也与其无任何关联。

**[→ 在线组件浏览页](https://claude.ai/code/artifact/b2fde18b-d23b-48ad-a313-381dade8bf6a)**

## 有什么不一样

大多数组件库给的是冷灰 + 系统无衬线体。这套不是：

- **暖中性，不是灰。** 色板从 `#f4f4f1` → `#e2e1da` → `#a6a59b`，通篇偏黄绿，
  更接近未漂白的纸，而不是 `#f4f4f4` 那种冷灰。
- **界面用衬线体。** 正文与标题走 Lora，`--font-sans` 只作兜底；代码与数据用 Geist Mono。
- **一路 token 到底。** `primitives → system → theme → 工具类 → 组件`。
  组件从不碰原始色值 —— 明暗自动翻转，没有任何组件需要写两套样式。

24 个组件：Alert、AlertDialog、Avatar、Badge、Button、Card、Collapsible、ConfirmDialog、
Dialog、DropdownMenu、Input、Label、Popover、ScrollArea、Select、Separator、Sidebar、
Skeleton、Switch、Textarea、Toast、Toaster、ToggleGroup、Tooltip。

## 安装

```bash
npm install @liuhanlin23/claude-ui
```

React 18+ 是 peer dependency。Tailwind v4 可选，见下。

## 使用

**自带 Tailwind v4**（推荐 —— 这样才能覆盖 token）：

```css
/* 你的入口 css */
@import "@liuhanlin23/claude-ui/src/styles/globals.css";
@source "../node_modules/@liuhanlin23/claude-ui/src";
```

**不用 Tailwind**（预编译版，约 77 kB；字体按需从包内取用）：

```ts
import "@liuhanlin23/claude-ui/styles.css"
```

两种方式都这么用：

```tsx
import { Button, Card, CardHeader, CardTitle, toast, Toaster } from "@liuhanlin23/claude-ui"

export function App() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>你好</CardTitle>
        </CardHeader>
      </Card>
      <Button onClick={() => toast.info("已保存")}>保存</Button>
      <Toaster />
    </>
  )
}
```

暗色由 `:root` 上的 `data-mode="dark"` 驱动；什么都不设时跟随 `prefers-color-scheme`。

## 定制 token

改哪一层取决于你要动什么 —— 完整架构见 [`src/styles/README.md`](src/styles/README.md)。

| 要改什么 | 改哪 |
|---|---|
| 某个原始色值 | `primitives.css` |
| 新增语义 token | `system.css`（明暗两套）**且** `theme.css`（接到 `--color-*`），缺一不生效 |
| 某个组件自己的 token | `system.css` 的设计 token 区 |

## 开发

```bash
npm install
npm run gallery:dev     # 组件浏览页，热更新
npm run gallery:build   # → gallery/gallery.html，自包含单文件
npm run build           # → dist/（ESM + .d.ts + 预编译 css）
npm run typecheck
```

组件浏览页既是开发环境，也是上面那个在线预览的产出源头。

## 关于多语言

组件源码注释是中文。所有面向用户的文案与无障碍标签默认英文，且都可以通过 props 覆盖
（`closeLabel`、`loadingLabel`、`cancelText` 等）。

## 许可

[MIT](LICENSE)。随包分发的字体（Lora、Geist Mono）采用 SIL Open Font License 1.1，
见 [`src/assets/fonts/LICENSE.md`](src/assets/fonts/LICENSE.md)。
