# giao-dien — Claude Code themes

Four animated themes for the Claude Code desktop app, each with its own color palette, rounded message cards, an animated SVG backdrop and soft ambient sound.

| Command | Theme | Modes |
|---|---|---|
| `/giaodien daovien` | **Đào Viên** — peach blossom valley: blossom branch, falling petals, cranes, pagoda lantern, oval message bubbles | light + dark |
| `/giaodien sonthuy` | **Sơn Thủy** — ink-wash mountains and mist, jade and gold | light + dark |
| `/giaodien vutru` | **Vũ Trụ** — black night sky, Milky Way, shooting stars, ringed planet | dark |
| `/giaodien koi` | **Hồ Cá Koi** — koi swimming around a lotus pond | light + dark |
| `/giaodien off` | back to the default look | |

`/giaodien` with no argument lists the themes. `/giaodien dienthoai <theme|theo>` picks a separate backdrop for the mobile app (`theo` = same as desktop). Your choice is remembered across sessions.

## Install

At the prompt of a Claude Code session:

```
/plugin install giao-dien --marketplace QuangDC/claude-mod-giao-dien
```

Answer `y` to add the marketplace, then pick a scope (user = every project). Then run `/giaodien daovien` (or any theme above).

## Uninstall

```
/plugin uninstall giao-dien
```
