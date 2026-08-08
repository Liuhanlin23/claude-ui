# Bundled fonts

本目录随包分发两套字体，均为 SIL Open Font License 1.1。OFL 允许自由使用、修改与再分发
（包括随软件捆绑与商用），但要求分发时附带完整的许可证文本 —— 见下表的 License 一列。

| 字体 | 用途 | 版权 | 上游 | License |
|---|---|---|---|---|
| Lora | `--font-serif`（正文 / 标题 / 斜体） | Copyright 2011 The Lora Project Authors，保留字体名 "Lora" | https://github.com/cyrealtype/Lora-Cyrillic | [Lora-OFL.txt](Lora-OFL.txt) |
| Geist Mono | `--font-mono`（代码 / 数据） | Copyright 2024 The Geist Project Authors | https://github.com/vercel/geist-font | [GeistMono-OFL.txt](GeistMono-OFL.txt) |

两份 OFL 全文取自上游仓库原文，未作改动。

## 升级字体时

替换 woff2 的同时重新拉一遍对应的 `OFL.txt` 并核对上表的版权声明 —— 上游会更新版权年份与
著作者列表（本表的 Geist 一行就修正过一次）。
