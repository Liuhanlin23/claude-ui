# Claude UI

**English** · [简体中文](README.zh-CN.md)

A warm-neutral React component library built on [Radix](https://www.radix-ui.com/) primitives
and Tailwind v4, with a three-layer design token system.

> **Not affiliated with Anthropic.** "Claude" is a trademark of Anthropic, PBC.
> This is an independent, unofficial component library, inspired by the visual language of
> claude.ai. It is not endorsed by or connected with Anthropic in any way.

**[→ Live component gallery](https://claude.ai/code/artifact/b2fde18b-d23b-48ad-a313-381dade8bf6a)**

## What makes it different

Most component libraries ship cool greys and a system sans. This one doesn't:

- **Warm neutrals, not grey.** The palette runs `#f4f4f1` → `#e2e1da` → `#a6a59b` — a yellow-green
  bias throughout, closer to unbleached paper than to `#f4f4f4`.
- **A serif for the interface.** Body text and headings are set in Lora; `--font-sans` exists only
  as a fallback. Geist Mono handles code and data.
- **Tokens all the way down.** `primitives → system → theme → utility classes → components`.
  Components never touch raw colors — light and dark flip automatically, with no component
  writing two sets of styles.

24 components: Alert, AlertDialog, Avatar, Badge, Button, Card, Collapsible, ConfirmDialog,
Dialog, DropdownMenu, Input, Label, Popover, ScrollArea, Select, Separator, Sidebar, Skeleton,
Switch, Textarea, Toast, Toaster, ToggleGroup, Tooltip.

## Install

```bash
npm install @liuhanlin23/claude-ui
```

React 18+ is a peer dependency. Tailwind v4 is optional — see below.

## Usage

**With your own Tailwind v4** (recommended — lets you override tokens):

```css
/* your entry css */
@import "@liuhanlin23/claude-ui/src/styles/globals.css";
@source "../node_modules/@liuhanlin23/claude-ui/src";
```

**Without Tailwind** (precompiled, ~77 kB; fonts are fetched from the package on demand):

```ts
import "@liuhanlin23/claude-ui/styles.css"
```

Either way:

```tsx
import { Button, Card, CardHeader, CardTitle, toast, Toaster } from "@liuhanlin23/claude-ui"

export function App() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Hello</CardTitle>
        </CardHeader>
      </Card>
      <Button onClick={() => toast.info("Saved")}>Save</Button>
      <Toaster />
    </>
  )
}
```

Dark mode is driven by `data-mode="dark"` on `:root`. With nothing set, it follows
`prefers-color-scheme`.

## Customizing tokens

Override the layer you need — see [`src/styles/README.md`](src/styles/README.md) for the full
architecture.

| To change | Edit |
|---|---|
| A raw color value | `primitives.css` |
| Add a semantic token | `system.css` (both modes) **and** `theme.css` (wire to `--color-*`) |
| A component's own tokens | `system.css`, the design-token block |

## Development

```bash
npm install
npm run gallery:dev     # component gallery with live reload
npm run gallery:build   # → gallery/gallery.html, a self-contained single file
npm run build           # → dist/ (ESM + .d.ts + precompiled css)
npm run typecheck
```

The gallery is both the development environment and the source of the live preview linked above.

## Notes on i18n

Component source comments are in Chinese. All user-facing strings and accessibility labels
default to English and are overridable via props (`closeLabel`, `loadingLabel`, `cancelText`, …).

## License

[MIT](LICENSE). Bundled fonts (Lora, Geist Mono) are under the SIL Open Font License 1.1 —
see [`src/assets/fonts/LICENSE.md`](src/assets/fonts/LICENSE.md).
