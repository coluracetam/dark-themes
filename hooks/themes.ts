import { ANIMALS } from './collections/animals'
import { ART } from './collections/art'
import { BAR } from './collections/bar'
import { CALM } from './collections/calm'
import { CITIES } from './collections/cities'
import { DESERT } from './collections/desert'
import { FANTASY } from './collections/fantasy'
import { FOREST } from './collections/forest'
import { GEMS } from './collections/gems'
import { KITCHEN } from './collections/kitchen'
import { LIBRARY } from './collections/library'
import { METALS } from './collections/metals'
import { NEON } from './collections/neon'
import { OCEAN } from './collections/ocean'
import { RETRO } from './collections/retro'
import { SEASONS } from './collections/seasons'
import { SINGLE } from './collections/single'
import { SPACE } from './collections/space'
import { TEXTILES } from './collections/textiles'
import { WEATHER } from './collections/weather'
import type { Ground } from './grounds'

export type Bubble = 'square' | 'round' | 'tab' | 'outline'

/** One dark theme: surfaces run darkest to lightest, every color six-digit hex. */
export type DarkTheme = {
  id: string
  label: string
  note: string
  surfaces: readonly [string, string, string, string]
  text: readonly [primary: string, secondary: string, muted: string]
  /** The color of the words in messages, which can run deeper than the app takes for all its text. */
  words?: string
  /** Heavier letters in messages, where a color needs more of itself to show. */
  weight?: 'medium'
  accent: string
  danger: string
  success: string
  warning: string
  pro: string
  /** Colors for changed lines and pull requests, or `roles` to reuse the five above; the app keeps its own without them. */
  git?: 'roles' | Record<'added' | 'removed' | 'modified' | 'merged' | 'closed' | 'conflicting' | 'draft', string>
  /** The surfaces at the `darker` depth, where dimming the usual ones would lose their hue. */
  darker?: readonly [string, string, string, string]
  /** What is drawn behind the conversation; a flat page without it. */
  ground?: Ground
  /** The font messages are set in; the app's own without it. */
  font?: 'mono' | 'serif' | 'cursive'
  /** The shape of your own messages; the app's own without it. */
  bubble?: Bubble
  /** Code highlighting to pair with it; the app keeps its own if it lacks the name. */
  code?: string
}

const CLASSICS: readonly DarkTheme[] = [
  // Made for long hours: warm surfaces, soft text in place of white, low-chroma colors.
  { id: 'lull', label: 'Lull', note: 'Soft, warm and low glare', surfaces: ['#1a1614', '#1f1b18', '#231f1b', '#27221e'], text: ['#cec3b4', '#aea393', '#968c7e'], accent: '#8fa3ad', danger: '#c47a70', success: '#93a67c', warning: '#c7a56b', pro: '#a996a8', git: { added: '#93a67c', removed: '#c47a70', modified: '#c7a56b', merged: '#a996a8', closed: '#b8786f', conflicting: '#c28e68', draft: '#968c7e' } },
  { id: 'lull-blue', label: 'Lull Blue', note: 'Soft, cool blue and low glare', surfaces: ['#111920', '#151e27', '#19232d', '#1d2833'], text: ['#b9c6d1', '#9aa9b6', '#80909e'], accent: '#84a9c4', danger: '#c27b78', success: '#8aa886', warning: '#c2a873', pro: '#a39bbb', git: { added: '#8aa886', removed: '#c27b78', modified: '#c2a873', merged: '#a39bbb', closed: '#b67876', conflicting: '#bd9070', draft: '#80909e' } },
  { id: 'lull-green', label: 'Lull Green', note: 'Soft, mossy green and low glare', surfaces: ['#111a15', '#15201a', '#19251e', '#1d2a23'], text: ['#bccabf', '#9dada1', '#829388'], accent: '#7fada8', danger: '#c27c70', success: '#90ab7c', warning: '#c4a96e', pro: '#a69aae', git: { added: '#90ab7c', removed: '#c27c70', modified: '#c4a96e', merged: '#a69aae', closed: '#b6796f', conflicting: '#bf916b', draft: '#829388' } },
  { id: 'terminal', label: 'Green Terminal', note: 'Phosphor green, monospaced', surfaces: ['#0a140c', '#0e1a11', '#122015', '#16261a'], text: ['#74e08e', '#58bd72', '#48a05f'], accent: '#3fd873', danger: '#e0705f', success: '#7fd47f', warning: '#d9b44a', pro: '#5fc9b0', git: { added: '#5fcf7a', removed: '#e0705f', modified: '#d9b44a', merged: '#5fc9b0', closed: '#cf6a5b', conflicting: '#d98f4a', draft: '#48a05f' }, font: 'mono' },
  { id: 'blue-terminal', label: 'Blue Terminal', note: 'Electric blue, monospaced', surfaces: ['#0a0f18', '#0c121d', '#0f1622', '#121a28'], text: ['#40c6ff', '#009bff', '#008af2'], words: '#00a6ff', weight: 'medium', accent: '#0080ff', danger: '#ff5a5f', success: '#00d4c0', warning: '#ffc02e', pro: '#7a7dff', git: { added: '#00d4c0', removed: '#ff5a5f', modified: '#ffc02e', merged: '#7a7dff', closed: '#f0525a', conflicting: '#ff9340', draft: '#008af2' }, font: 'mono' },
  { id: 'night-sky', label: 'Night Sky', note: 'Light blue on starry navy, monospaced', surfaces: ['#0b1228', '#101833', '#141d3a', '#182141'], darker: ['#060a18', '#0a1022', '#0e152b', '#121b35'], text: ['#9fc8fa', '#7fa8de', '#6e90c4'], accent: '#5aa2ff', danger: '#e57a7a', success: '#7cc4a0', warning: '#dcb866', pro: '#a79bf0', git: { added: '#7cc4a0', removed: '#e57a7a', modified: '#dcb866', merged: '#a79bf0', closed: '#d06f72', conflicting: '#d99a63', draft: '#6e90c4' }, font: 'mono', ground: { art: 'stars', tones: ['#26345a', '#374a78', '#4a608f'] } },
  { id: 'tokyo-night', label: 'Tokyo Night', note: 'Indigo and neon blue', surfaces: ['#16161e', '#1a1b26', '#1f2130', '#24283b'], text: ['#d5dcfa', '#b4bee6', '#949dc6'], accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7', code: 'tokyo-night' },
  { id: 'catppuccin', label: 'Catppuccin Mocha', note: 'Soft pastels', surfaces: ['#181825', '#1e1e2e', '#242437', '#2a2b3e'], text: ['#dbe2fa', '#bac2de', '#a0a6c2'], accent: '#cba6f7', danger: '#f38ba8', success: '#a6e3a1', warning: '#f9e2af', pro: '#89b4fa', code: 'catppuccin-mocha' },
  { id: 'dracula', label: 'Dracula', note: 'Purple and pink', surfaces: ['#21222c', '#282a36', '#2e303e', '#343746'], text: ['#f8f8f2', '#d2d4e0', '#adb1c9'], accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6', code: 'dracula' },
  { id: 'nord', label: 'Nord', note: 'Arctic blue-gray', surfaces: ['#272c36', '#2e3440', '#333a47', '#3b4252'], text: ['#eceff4', '#d8dee9', '#b4bdcd'], accent: '#88c0d0', danger: '#bf616a', success: '#a3be8c', warning: '#ebcb8b', pro: '#b48ead', code: 'nord' },
  { id: 'gruvbox', label: 'Gruvbox', note: 'Retro and warm', surfaces: ['#1d2021', '#282828', '#2e2c2b', '#353230'], text: ['#f2e5bc', '#d5c4a1', '#b5a693'], accent: '#83a598', danger: '#fb4934', success: '#b8bb26', warning: '#fabd2f', pro: '#d3869b', code: 'gruvbox-dark-medium' },
  { id: 'one-dark', label: 'One Dark', note: 'The Atom classic', surfaces: ['#21252b', '#282c34', '#2d323b', '#333842'], text: ['#dfe3ea', '#bdc4d0', '#a2aab8'], accent: '#61afef', danger: '#e06c75', success: '#98c379', warning: '#e5c07b', pro: '#c678dd', code: 'one-dark-pro' },
  { id: 'rose-pine', label: 'Rosé Pine', note: 'Muted rose and gold', surfaces: ['#191724', '#1f1d2e', '#242236', '#2a273f'], text: ['#e6e3f7', '#c5c1da', '#a19dbb'], accent: '#c4a7e7', danger: '#eb6f92', success: '#6fb3a0', warning: '#f6c177', pro: '#ebbcba', code: 'rose-pine' },
  { id: 'kanagawa', label: 'Kanagawa', note: 'Ink and old paper', surfaces: ['#16161d', '#1f1f28', '#252530', '#2a2a37'], text: ['#e4dec4', '#c8c093', '#a5a08c'], accent: '#7e9cd8', danger: '#e46876', success: '#98bb6c', warning: '#e6c384', pro: '#957fb8', code: 'kanagawa-wave' },
  { id: 'everforest', label: 'Everforest', note: 'Quiet woodland', surfaces: ['#232a2e', '#2d353b', '#313a40', '#374247'], text: ['#e6dcc3', '#cdc4ad', '#b0b5a6'], accent: '#7fbbb3', danger: '#e67e80', success: '#a7c080', warning: '#dbbc7f', pro: '#d699b6', code: 'everforest-dark' },
  { id: 'solarized', label: 'Solarized Dark', note: 'Deep teal', surfaces: ['#002029', '#002b36', '#05323e', '#073945'], text: ['#e4e2d2', '#b9c4c4', '#98a8a9'], accent: '#268bd2', danger: '#dc322f', success: '#859900', warning: '#b58900', pro: '#6c71c4', code: 'solarized-dark' },
  { id: 'monokai', label: 'Monokai', note: 'Bright on olive', surfaces: ['#1e1f1a', '#272822', '#2d2e27', '#34352d'], text: ['#f8f8f2', '#d6d6c8', '#b0b09f'], accent: '#66d9ef', danger: '#f92672', success: '#a6e22e', warning: '#fd971f', pro: '#ae81ff', code: 'monokai' },
  { id: 'synthwave', label: 'Synthwave', note: 'Neon at night', surfaces: ['#1d1830', '#262040', '#2c254a', '#322a53'], text: ['#f6f0ff', '#d3c8ec', '#b0a3d0'], accent: '#ff7edb', danger: '#fe4450', success: '#72f1b8', warning: '#fede5d', pro: '#36f9f6', code: 'synthwave-84' },
  { id: 'ayu', label: 'Ayu Dark', note: 'Near-black and amber', surfaces: ['#0b0e14', '#11151c', '#161b24', '#1b212c'], text: ['#dad8d0', '#b5b7b8', '#8f969f'], accent: '#e6b450', danger: '#f07178', success: '#aad94c', warning: '#ff8f40', pro: '#d2a6ff', code: 'ayu-dark' },
  { id: 'midnight', label: 'Midnight', note: 'True black for OLED', surfaces: ['#000000', '#0a0a0c', '#121215', '#19191d'], text: ['#ededf0', '#c0c0c8', '#94949e'], accent: '#6ea8fe', danger: '#ff6b6b', success: '#5fd38d', warning: '#f5b84b', pro: '#b197fc' },
  { id: 'carbon', label: 'Carbon', note: 'Neutral gray, no tint', surfaces: ['#161616', '#1e1e1e', '#252525', '#2c2c2c'], text: ['#f0f0f0', '#cacaca', '#a2a2a2'], accent: '#78a9ff', danger: '#fa6d72', success: '#42be65', warning: '#e8b339', pro: '#be95ff' },
  { id: 'ember', label: 'Ember', note: 'Coals and brown', surfaces: ['#1a1210', '#231916', '#2b1f1b', '#332520'], text: ['#f5e6dc', '#d6c0b2', '#b09a8c'], accent: '#f0803c', danger: '#e5484d', success: '#8fb573', warning: '#f2b84b', pro: '#d98cb3' },
  { id: 'abyss', label: 'Abyss', note: 'Deep-sea blue', surfaces: ['#06121f', '#0b1a2b', '#102236', '#152a41'], text: ['#e0eefa', '#b3c8dc', '#8ba4bc'], accent: '#38bdf8', danger: '#f87171', success: '#4ade9a', warning: '#fbbf4a', pro: '#a5a0fb' },
  { id: 'moss', label: 'Moss', note: 'Dark green and cream', surfaces: ['#101812', '#172119', '#1d2920', '#243127'], text: ['#e8eedf', '#c3cdb9', '#9baa94'], accent: '#8fce7a', danger: '#e8746a', success: '#6fc28b', warning: '#dcb45a', pro: '#b7a3d9' },
]

export type Collection = { id: string; label: string; note: string; themes: readonly DarkTheme[] }

/** Themes by collection, in the order the picker lists them. */
export const COLLECTIONS: readonly Collection[] = [
  { id: 'classics', label: 'Classics', note: 'Editor favorites and the first themes made here', themes: CLASSICS },
  { id: 'space', label: 'Deep Space', note: 'Planets, stars and the dark between them', themes: SPACE },
  { id: 'ocean', label: 'Ocean', note: 'From tide pools down to the trench', themes: OCEAN },
  { id: 'forest', label: 'Forest Floor', note: 'Moss, bark and things that grow in shade', themes: FOREST },
  { id: 'weather', label: 'Weather', note: 'Skies with something happening in them', themes: WEATHER },
  { id: 'gems', label: 'Gemstones', note: 'Cut, polished and lit from inside', themes: GEMS },
  { id: 'metals', label: 'Metalwork', note: 'Alloys, forges and workbenches', themes: METALS },
  { id: 'kitchen', label: 'Kitchen', note: 'Roasted, steeped, salted and spiced', themes: KITCHEN },
  { id: 'bar', label: 'Bar Cart', note: 'Low light and something in a glass', themes: BAR },
  { id: 'cities', label: 'Night Cities', note: 'Streetlight, stone and water', themes: CITIES },
  { id: 'neon', label: 'Neon', note: 'Loud color on a quiet page', themes: NEON },
  { id: 'retro', label: 'Old Machines', note: 'Phosphor, paper tape and beige plastic', themes: RETRO },
  { id: 'art', label: 'Studio', note: 'Ink, paint, paper and glass', themes: ART },
  { id: 'library', label: 'Library', note: 'Serif type and a good lamp', themes: LIBRARY },
  { id: 'textiles', label: 'Textiles', note: 'Woven, dyed and stitched', themes: TEXTILES },
  { id: 'seasons', label: 'Seasons', note: 'A year of evenings', themes: SEASONS },
  { id: 'desert', label: 'Desert and Stone', note: 'Dry heat, cold rock', themes: DESERT },
  { id: 'calm', label: 'Quiet', note: 'Low contrast glare, gentle color', themes: CALM },
  { id: 'fantasy', label: 'Once Upon', note: 'Spells, beasts and old keeps', themes: FANTASY },
  { id: 'animals', label: 'Wild Things', note: 'Fur, feather and shell', themes: ANIMALS },
  { id: 'single', label: 'One Color', note: 'Page, text and accent in a single hue', themes: SINGLE },
]

export const THEMES: readonly DarkTheme[] = COLLECTIONS.flatMap(one => one.themes)

export const DEFAULT_ID = 'tokyo-night'

const plain = (text: string): string =>
  text.toLowerCase().replace(/é/g, 'e').replace(/[^a-z0-9]/g, '')

/** Finds a theme by id or label, whole first, then by how it starts. */
export const findTheme = (typed: string): DarkTheme | undefined => {
  const want = plain(typed)

  if (want === '') {
    return undefined
  }

  return (
    THEMES.find(one => plain(one.id) === want || plain(one.label) === want) ??
    THEMES.find(one => plain(one.id).startsWith(want) || plain(one.label).startsWith(want))
  )
}

/** Themes whose name, description or collection holds every word typed; all of them for no words. */
export const searchThemes = (typed: string, collection?: string): readonly DarkTheme[] => {
  const words = typed.split(/\s+/).map(plain).filter(word => word !== '')

  return COLLECTIONS.filter(group => collection === undefined || group.id === collection).flatMap(group =>
    group.themes.filter(one => {
      const said = [one.label, one.note, group.label].map(plain).join(' ')

      return words.every(word => said.includes(word))
    }),
  )
}
