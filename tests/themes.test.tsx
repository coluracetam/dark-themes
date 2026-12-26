import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { buildLook } from '../hooks/colors'
import { DEPTHS, surfacesAt } from '../hooks/depth'
import { findTheme, THEMES } from '../hooks/themes'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const
const PANE = {
  plugin: 'dark-themes',
  component: 'Pane',
  requestId: 'dark-themes',
  surface: 'desktop',
  props: {
    title: 'Dark themes',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

const typed = (args: string) =>
  ({
    command: 'dark-theme',
    args,
    origin: { kind: 'composer' },
    presentation: { isFullscreen: false, columns: 80 },
  }) as const

const light = (hex: string): number => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map(at => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map(part => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4))

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The WCAG contrast of two colors, from 1 to 21. */
const contrast = (one: string, other: string): number => {
  const [dim = 0, bright = 0] = [light(one), light(other)].sort((a, b) => a - b)

  return (bright + 0.05) / (dim + 0.05)
}

/** Stands for the engine; what was set, cleared and opened lands in the log. */
const engine = (on: On, stored: Record<string, unknown>): string[] => {
  const log: string[] = []
  mock.store(on, stored)
  mock.clock(on)
  on('command.register', () => ({ value: { command: 'dark-theme' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.open', () => {
    log.push('open')

    return { value: { isPlaced: true } }
  })
  on('theme.set', (_, e) => {
    log.push(e.colors?.label ?? 'none')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('theme.clear', () => {
    log.push('clear')

    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  return log
}

test('Desktop paints each theme at every depth, with the type it names', () => {
  for (const one of THEMES) {
    for (const depth of DEPTHS) {
      const { look, problems } = buildLook(one, depth.id)
      expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
      expect(look.style?.Text?.fontFamily?.[0]).toBe(one.font)
      expect(look.style?.Text?.color).toBe(one.words)
      expect(look.style?.Text?.fontWeight).toBe(one.weight)
    }
    expect(surfacesAt(one, 'black')[0]).toBe('#000000')
  }
})

test('errors and warnings never look like a theme\'s own text', () => {
  const apart = (one: string, other: string): number =>
    Math.hypot(...[1, 3, 5].map(at => parseInt(one.slice(at, at + 2), 16) - parseInt(other.slice(at, at + 2), 16)))

  for (const one of THEMES) {
    for (const color of [one.danger, one.warning]) {
      expect(apart(color, one.words ?? one.text[0])).toBeGreaterThan(60)
    }
  }
})

test('text stays readable on every surface, at every depth', () => {
  const hard: string[] = []
  for (const one of THEMES) {
    for (const { id } of DEPTHS) {
      for (const surface of surfacesAt(one, id)) {
        if (contrast(one.text[0], surface) < (one.isHighlightDeep ? 5.5 : 7) || contrast(one.words ?? one.text[0], surface) < 5.5 || contrast(one.text[2], surface) < 4.5) {
          hard.push(`${one.id} at ${id} on ${surface}`)
        }
      }
    }
  }
  expect(hard).toEqual([])
})

test('there is a theme for each major color, found by id, label or the color alone', () => {
  expect(THEMES.map(one => one.id)).toEqual([
    'red-terminal',
    'orange-terminal',
    'yellow-terminal',
    'terminal',
    'cyan-terminal',
    'blue-terminal',
    'purple-terminal',
    'pink-terminal',
    'white-terminal',
  ])
  for (const one of THEMES) {
    expect(findTheme(one.id)?.id).toBe(one.id)
    expect(findTheme(one.label)?.id).toBe(one.id)
  }
  for (const color of ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'pink', 'white']) {
    expect(findTheme(color)?.label.toLowerCase()).toBe(`${color} terminal`)
  }
  expect(findTheme('terminal')?.id).toBe('terminal')
  expect(findTheme('nope')).toBe(undefined)
})

test('the first run shows a theme and the picker', async ($, on) => {
  const log = engine(on, {})
  await $.session.start(START)
  expect(log).toEqual(['Green Terminal', 'open'])
})

test('a later session brings the saved theme back, and off stays off', async ($, on) => {
  const log = engine(on, { theme: 'blue-terminal' })
  await $.session.start(START)
  expect(log).toEqual(['Blue Terminal'])
  await $.command.run(typed('off'))
  await $.session.start(START)
  expect(log).toEqual(['Blue Terminal', 'clear'])
})

test('a saved theme that was removed gives way to the first one', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  await $.session.start(START)
  expect(log).toEqual(['Green Terminal'])
})

test('the command sets by name, switches, and names the themes for a wrong one', async ($, on) => {
  const log = engine(on, { theme: 'blue-terminal' })
  await $.command.run(typed('white'))
  await $.command.run(typed('next'))
  await $.command.run(typed('green'))
  expect(log).toEqual(['White Terminal', 'Red Terminal', 'Green Terminal'])
  expect((await $.command.run(typed('zzz'))).text).toMatch(/No theme is called "zzz"\. Try: red-terminal, .*white-terminal/)
})

test('a press in the pane sets the theme and marks it on', async ($, on) => {
  const log = engine(on, { theme: 'terminal' })
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'blue-terminal' })
  expect(log).toEqual(['Blue Terminal'])
  expect((await ui.find({ key: 'blue-terminal' }))?.text).toMatch(/On/)
  await ui.press({ key: 'off' })
  expect(log).toEqual(['Blue Terminal', 'clear'])
  await ui.unmount()
})

test('depth redraws the theme showing, stays for later, and leaves off alone', async ($, on) => {
  const log = engine(on, { theme: 'terminal' })
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'depth-black' })
  expect(log).toEqual(['Green Terminal'])
  expect((await $.command.run(typed('blue'))).text).toBe('Blue Terminal is on (black).')
  await $.command.run(typed('off'))
  await $.command.run(typed('darker'))
  expect(log).toEqual(['Green Terminal', 'Blue Terminal', 'clear'])
  await ui.unmount()
})

test('an open session follows a theme, a depth and an off saved by another one', async ($, on) => {
  const log: string[] = []
  const pages: string[] = []
  // What another session writes to the file both read.
  const saved: Record<string, unknown> = { theme: 'terminal' }
  const clock = mock.clock(on)
  on('store.get', (_, e) => ({ value: saved[e.key] }))
  on('store.set', () => {
    log.push('wrote')

    return { value: undefined }
  })
  on('command.register', () => ({ value: { command: 'dark-theme' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    log.push(e.colors?.label ?? 'none')
    pages.push(JSON.stringify(e.colors?.inputs.dark))

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('theme.clear', () => {
    log.push('clear')

    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  await $.session.start(START)
  await clock.advance(10_000)
  expect(log).toEqual(['Green Terminal'])

  saved.theme = 'blue-terminal'
  await clock.advance(2000)
  await clock.advance(10_000)
  expect(log).toEqual(['Green Terminal', 'Blue Terminal'])

  saved.depth = 'black'
  await clock.advance(2000)
  expect(log).toEqual(['Green Terminal', 'Blue Terminal', 'Blue Terminal'])
  expect(pages[2]).not.toBe(pages[1])

  saved.theme = 'off'
  await clock.advance(10_000)
  expect(log).toEqual(['Green Terminal', 'Blue Terminal', 'Blue Terminal', 'clear'])

  // A name this version lacks shows the default once, not again at every look.
  saved.theme = 'nord'
  await clock.advance(10_000)
  expect(log).toEqual(['Green Terminal', 'Blue Terminal', 'Blue Terminal', 'clear', 'Green Terminal'])
})
