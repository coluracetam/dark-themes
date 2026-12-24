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
  /** Colors for changed lines and pull requests. */
  git: Record<'added' | 'removed' | 'modified' | 'merged' | 'closed' | 'conflicting' | 'draft', string>
  /** The font messages are set in; the app's own without it. */
  font?: 'mono'
}

export const THEMES: readonly DarkTheme[] = [
  { id: 'terminal', label: 'Green Terminal', note: 'Phosphor green, monospaced', surfaces: ['#0a140c', '#0e1a11', '#122015', '#16261a'], text: ['#74e08e', '#58bd72', '#48a05f'], accent: '#3fd873', danger: '#e0705f', success: '#7fd47f', warning: '#d9b44a', pro: '#5fc9b0', git: { added: '#5fcf7a', removed: '#e0705f', modified: '#d9b44a', merged: '#5fc9b0', closed: '#cf6a5b', conflicting: '#d98f4a', draft: '#48a05f' }, font: 'mono' },
  { id: 'blue-terminal', label: 'Blue Terminal', note: 'Electric blue, monospaced', surfaces: ['#0a0f18', '#0c121d', '#0f1622', '#121a28'], text: ['#40c6ff', '#009bff', '#008af2'], words: '#00a6ff', weight: 'medium', accent: '#0080ff', danger: '#ff5a5f', success: '#00d4c0', warning: '#ffc02e', pro: '#7a7dff', git: { added: '#00d4c0', removed: '#ff5a5f', modified: '#ffc02e', merged: '#7a7dff', closed: '#f0525a', conflicting: '#ff9340', draft: '#008af2' }, font: 'mono' },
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
