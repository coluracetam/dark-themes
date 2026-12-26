# Dark themes

A mod for Claude Code that adds nine dark themes to the Code tab of the Claude desktop app, styled after old terminal screens: red, orange, yellow, green, cyan, blue, purple, pink and white. Pick one in a pane or with the `/dark-theme` command. Changing colors needs Claude Code 2.1.324 or later.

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
| `/dark-theme blue` | Turns on a theme by its color or full name |
| `/dark-theme next` | Steps to the next color |
| `/dark-theme black`, `darker` or `original` | Sets how dark every theme is; `darker` is the default |
| `/dark-theme off` | Brings back the app's own look |

The first run turns on Green Terminal and opens the picker. The theme and depth you choose are remembered, and every open session on the computer switches to them within a couple of seconds.

## Themes

| Theme | Name to type | Look |
| --- | --- | --- |
| Red Terminal | `red-terminal` | Pure neon red, monospaced |
| Orange Terminal | `orange-terminal` | Glowing orange, monospaced |
| Yellow Terminal | `yellow-terminal` | Bright yellow, monospaced |
| Green Terminal | `terminal` | Phosphor green, monospaced |
| Cyan Terminal | `cyan-terminal` | Neon cyan, monospaced |
| Blue Terminal | `blue-terminal` | Electric blue, monospaced |
| Purple Terminal | `purple-terminal` | Electric purple, monospaced |
| Pink Terminal | `pink-terminal` | Neon rose pink, monospaced |
| White Terminal | `white-terminal` | Clean white, monospaced |

## Add a theme

Add an entry to `hooks/themes.ts`, with surfaces from darkest to lightest and every color as six-digit hex. `DarkTheme` in that file describes every field. Then run `claude plugin test .`, which checks that the text is readable and that the desktop app will paint the theme at every depth.

`hooks/make-colors.js` and `hooks/make-colors.d.ts` are copied from Claude Code's plugin-authoring skill. Leave them as they are.

This is a community mod, not an Anthropic product.

## License

[MIT](LICENSE), except `hooks/make-colors.js` and `hooks/make-colors.d.ts`. Those come with Claude Code and are not covered by this license.
