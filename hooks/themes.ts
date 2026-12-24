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
  /** A deeper amber behind highlighted text, so the app's text can run deeper too and still be read there. */
  isHighlightDeep?: true
  pro: string
  /** Colors for changed lines and pull requests. */
  git: Record<'added' | 'removed' | 'modified' | 'merged' | 'closed' | 'conflicting' | 'draft', string>
  /** The font messages are set in; the app's own without it. */
  font?: 'mono'
}

export const THEMES: readonly DarkTheme[] = [
  { id: 'red-terminal', label: 'Red Terminal', note: 'Pure neon red, monospaced', surfaces: ['#070303', '#0b0505', '#0f0707', '#130909'], text: ['#ff4d4d', '#f53f3f', '#e63a3a'], words: '#ff3d3d', weight: 'medium', accent: '#ff1f1f', danger: '#ff4fb0', success: '#3fd6a0', warning: '#ffb52e', isHighlightDeep: true, pro: '#ff8a5c', git: { added: '#3fd6a0', removed: '#ff4fb0', modified: '#ffb52e', merged: '#ff8a5c', closed: '#ff4fb0', conflicting: '#ffb52e', draft: '#e63a3a' }, font: 'mono' },
  { id: 'orange-terminal', label: 'Orange Terminal', note: 'Glowing orange, monospaced', surfaces: ['#0a0602', '#0f0a05', '#140d07', '#18110a'], text: ['#ff9f3e', '#e37b12', '#c76c10'], words: '#ff8a14', weight: 'medium', accent: '#ff7300', danger: '#ff4d5e', success: '#4fd68a', warning: '#ffe03a', pro: '#ff9f7a', git: { added: '#4fd68a', removed: '#ff4d5e', modified: '#ffe03a', merged: '#ff9f7a', closed: '#ff4d5e', conflicting: '#ffe03a', draft: '#c76c10' }, font: 'mono' },
  { id: 'yellow-terminal', label: 'Yellow Terminal', note: 'Bright yellow, monospaced', surfaces: ['#090702', '#0d0b05', '#110e07', '#15120a'], text: ['#ffd60a', '#ccab08', '#998006'], words: '#ffd60a', weight: 'medium', accent: '#ffc800', danger: '#ff5a52', success: '#5fdc7a', warning: '#ff962e', pro: '#ffb054', git: { added: '#5fdc7a', removed: '#ff5a52', modified: '#ff962e', merged: '#ffb054', closed: '#ff5a52', conflicting: '#ff962e', draft: '#998006' }, font: 'mono' },
  { id: 'terminal', label: 'Green Terminal', note: 'Phosphor green, monospaced', surfaces: ['#0a140c', '#0e1a11', '#122015', '#16261a'], text: ['#74e08e', '#58bd72', '#48a05f'], accent: '#3fd873', danger: '#e0705f', success: '#7fd47f', warning: '#d9b44a', pro: '#5fc9b0', git: { added: '#5fcf7a', removed: '#e0705f', modified: '#d9b44a', merged: '#5fc9b0', closed: '#cf6a5b', conflicting: '#d98f4a', draft: '#48a05f' }, font: 'mono' },
  { id: 'cyan-terminal', label: 'Cyan Terminal', note: 'Neon cyan, monospaced', surfaces: ['#071314', '#0a1819', '#0e1d1f', '#122325'], text: ['#00e5ff', '#00c1d6', '#009cad'], words: '#00e5ff', weight: 'medium', accent: '#00c8f0', danger: '#ff5f66', success: '#3dff9e', warning: '#ffc53d', pro: '#5aa8ff', git: { added: '#3dff9e', removed: '#ff5f66', modified: '#ffc53d', merged: '#5aa8ff', closed: '#ff5f66', conflicting: '#ffc53d', draft: '#009cad' }, font: 'mono' },
  { id: 'blue-terminal', label: 'Blue Terminal', note: 'Electric blue, monospaced', surfaces: ['#0a0f18', '#0c121d', '#0f1622', '#121a28'], text: ['#40c6ff', '#009bff', '#008af2'], words: '#00a6ff', weight: 'medium', accent: '#0080ff', danger: '#ff5a5f', success: '#00d4c0', warning: '#ffc02e', pro: '#7a7dff', git: { added: '#00d4c0', removed: '#ff5a5f', modified: '#ffc02e', merged: '#7a7dff', closed: '#f0525a', conflicting: '#ff9340', draft: '#008af2' }, font: 'mono' },
  { id: 'purple-terminal', label: 'Purple Terminal', note: 'Electric purple, monospaced', surfaces: ['#070510', '#0c0915', '#110d1a', '#15111f'], text: ['#cfa0ff', '#ae6df0', '#a366e0'], words: '#b974ff', weight: 'medium', accent: '#a040ff', danger: '#ff5470', success: '#2fd8b0', warning: '#ffc042', pro: '#ff6ad5', git: { added: '#2fd8b0', removed: '#ff5470', modified: '#ffc042', merged: '#ff6ad5', closed: '#ff5470', conflicting: '#ffc042', draft: '#a366e0' }, font: 'mono' },
  { id: 'pink-terminal', label: 'Pink Terminal', note: 'Neon rose pink, monospaced', surfaces: ['#070305', '#0b0508', '#0f070b', '#13090e'], text: ['#ff4da6', '#f53f9a', '#e63a90'], words: '#ff3d9e', weight: 'medium', accent: '#ff1f8f', danger: '#ff6a3c', success: '#35d9a8', warning: '#ffc23d', isHighlightDeep: true, pro: '#b884ff', git: { added: '#35d9a8', removed: '#ff6a3c', modified: '#ffc23d', merged: '#b884ff', closed: '#ff6a3c', conflicting: '#ffc23d', draft: '#e63a90' }, font: 'mono' },
  { id: 'white-terminal', label: 'White Terminal', note: 'Clean white, monospaced', surfaces: ['#101112', '#141516', '#191a1b', '#1e1f20'], text: ['#f2f4f5', '#bfc1c2', '#8c8e8e'], words: '#f2f4f5', weight: 'medium', accent: '#c9ced2', danger: '#ff6b6b', success: '#5fd38d', warning: '#f2bd4b', pro: '#a9b4c0', git: { added: '#5fd38d', removed: '#ff6b6b', modified: '#f2bd4b', merged: '#a9b4c0', closed: '#ff6b6b', conflicting: '#f2bd4b', draft: '#8c8e8e' }, font: 'mono' },
]

export const DEFAULT_ID = 'terminal'

const plain = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]/g, '')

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
