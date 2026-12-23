/** The id of the theme showing, or `off`. */
export type Current = string

/** How near to black the surfaces are. */
export type Depth = 'black' | 'darker' | 'original'

/** What the picker lists: a collection's id or `all`, the words searched for, and the page, from 0. */
export type Browse = { collection: string; search: string; page: number }

declare module 'claude-code' {
  interface PluginState {
    'dark-themes': { current: Current; depth: Depth; browse: Browse }
  }
}
