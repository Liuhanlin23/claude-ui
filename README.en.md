# Claude UI

[简体中文](README.md) · **English**

A React component library reproducing the claude.ai design system, built on
[Radix](https://www.radix-ui.com/) primitives and Tailwind v4.

**[→ Live component gallery](https://claude.ai/code/artifact/b2fde18b-d23b-48ad-a313-381dade8bf6a)**

The palette is warm-neutral (`#f4f4f1` → `#e2e1da` → `#a6a59b` — a yellow-green bias throughout,
closer to unbleached paper). Body text and headings are set in Lora, code and data in Geist Mono;
both are self-hosted and ship with the package. Styles flow through three token layers
(`primitives → system → theme → utility classes → components`) — components use semantic utility
classes only and never touch raw color values, so light and dark swap automatically with no
component writing two sets of styles.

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

## License

[MIT](LICENSE). Bundled fonts (Lora, Geist Mono) are under the SIL Open Font License 1.1 —
see [`src/assets/fonts/LICENSE.md`](src/assets/fonts/LICENSE.md).
