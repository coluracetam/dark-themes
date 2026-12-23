# Dark themes

A mod for Claude Code that adds 23 dark themes to the Code tab of the Claude desktop app, with a picker pane and a `/dark-theme` command. Changing colors needs Claude Code 2.1.324 or later.

## Install

At the prompt of a terminal session:

```
/plugin install dark-themes --marketplace coluracetam/dark-themes
```

Answer `y` to add the marketplace, then choose a scope. The user scope turns the mod on in every session.

From a shell:

```
claude plugin install dark-themes --marketplace coluracetam/dark-themes
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `coluracetam/dark-themes`, then **Add plugin**.

## Use

| Type | What it does |
| --- | --- |
| `/dark-theme` | Opens the picker |
| `/dark-theme lull` | Turns on a theme by name; the start of a name is enough |
| `/dark-theme next` | Steps to the next theme |
| `/dark-theme black`, `darker` or `original` | Sets how dark every theme is; `darker` is the default |
| `/dark-theme off` | Brings back the app's own look |

The first run turns on Tokyo Night and opens the picker. The theme and depth you choose are remembered.

## Themes

| Theme | Name to type | Look |
| --- | --- | --- |
| Lull | `lull` | Soft, warm and low glare |
| Lull Blue | `lull-blue` | Soft, cool blue and low glare |
| Lull Green | `lull-green` | Soft, mossy green and low glare |
| Green Terminal | `terminal` | Phosphor green, monospaced |
| Night Sky | `night-sky` | Light blue on starry navy, monospaced |
| Tokyo Night | `tokyo-night` | Indigo and neon blue |
| Catppuccin Mocha | `catppuccin` | Soft pastels |
| Dracula | `dracula` | Purple and pink |
| Nord | `nord` | Arctic blue-gray |
| Gruvbox | `gruvbox` | Retro and warm |
| One Dark | `one-dark` | The Atom classic |
| Rosé Pine | `rose-pine` | Muted rose and gold |
| Kanagawa | `kanagawa` | Ink and old paper |
| Everforest | `everforest` | Quiet woodland |
| Solarized Dark | `solarized` | Deep teal |
| Monokai | `monokai` | Bright on olive |
| Synthwave | `synthwave` | Neon at night |
| Ayu Dark | `ayu` | Near-black and amber |
| Midnight | `midnight` | True black for OLED |
| Carbon | `carbon` | Neutral gray, no tint |
| Ember | `ember` | Coals and brown |
| Abyss | `abyss` | Deep-sea blue |
| Moss | `moss` | Dark green and cream |

Those named after well-known editor themes are adaptations, with some shades adjusted for readability. The three Lull themes, Green Terminal, Night Sky, Midnight, Carbon, Ember, Abyss and Moss were made for this mod.

## Add a theme

Add an entry to `hooks/themes.ts`, with surfaces from darkest to lightest and every color as six-digit hex. Then run `claude plugin test .`, which checks that the desktop app will paint the theme at every depth.

`hooks/make-colors.js` and `hooks/make-colors.d.ts` are copied from Claude Code's plugin-authoring skill. Leave them as they are.

## Credits

These themes are adapted from other people's color palettes. This mod is not affiliated with or endorsed by any of them:

Tokyo Night (enkia), Catppuccin, Dracula (Zeno Rocha), Nord (Arctic Ice Studio), Gruvbox (Pavel Pertsev), One Dark (Atom), Rosé Pine, Kanagawa (rebelot), Everforest (sainnhe), Solarized (Ethan Schoonover), Monokai (Wimer Hazenberg), SynthWave '84 (Robb Owen) and Ayu (dempfi).

This is a community mod, not an Anthropic product.

## License

[MIT](LICENSE), except `hooks/make-colors.js` and `hooks/make-colors.d.ts`. Those come with Claude Code and are not covered by this license.
