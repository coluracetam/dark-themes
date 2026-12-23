/** The id of the theme showing, or `off`. */
export type Current = string

/** How near to black the surfaces are. */
export type Depth = 'black' | 'darker' | 'original'

declare module 'claude-code' {
  interface PluginState {
    'dark-themes': { current: Current; depth: Depth }
  }
}
