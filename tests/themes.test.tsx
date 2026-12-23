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

/** Stands for the engine; what was set, cleared and opened lands in the log. */
const engine = (on: On, stored: Record<string, unknown>): string[] => {
  const log: string[] = []
  mock.store(on, stored)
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

test('every theme is one Desktop paints, under an id of its own', () => {
  for (const one of THEMES) {
    for (const depth of DEPTHS) {
      expect(buildLook(one, depth.id).problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
    }
    expect(surfacesAt(one, 'black')[0]).toBe('#000000')
  }
  expect(new Set(THEMES.map(one => one.id)).size).toBe(THEMES.length)
})

test('a theme is found by id, label or how it starts', () => {
  expect(findTheme('Rosé Pine')?.id).toBe('rose-pine')
  expect(findTheme('tokyo')?.id).toBe('tokyo-night')
  expect(findTheme('lull')?.id).toBe('lull')
  expect(findTheme('lull green')?.id).toBe('lull-green')
  expect(findTheme('terminal')?.id).toBe('terminal')
  expect(findTheme('green')?.id).toBe('terminal')
  expect(findTheme('night')?.id).toBe('night-sky')
  expect(findTheme('nope')).toBe(undefined)
})

test('the first run shows a theme and the picker', async ($, on) => {
  const log = engine(on, {})
  await $.session.start(START)
  expect(log).toEqual(['Tokyo Night', 'open'])
})

test('a later session brings the saved theme back, and off stays off', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  await $.session.start(START)
  expect(log).toEqual(['Nord'])
  await $.command.run(typed('off'))
  await $.session.start(START)
  expect(log).toEqual(['Nord', 'clear'])
})

test('the command sets by name, steps on, and names the themes for a wrong one', async ($, on) => {
  const log = engine(on, { theme: 'moss' })
  await $.command.run(typed('next'))
  await $.command.run(typed('Dracula'))
  const wrong = await $.command.run(typed('zzz'))
  expect(log).toEqual(['Lull', 'Dracula'])
  expect(wrong.text).toMatch(/No theme is called "zzz"/)
})

test('a press in the pane sets the theme and marks it on', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'ember' })
  expect(log).toEqual(['Ember'])
  expect((await ui.find({ key: 'ember' }))?.text).toMatch(/On/)
  await ui.press({ key: 'off' })
  expect(log).toEqual(['Ember', 'clear'])
  await ui.unmount()
})

test('depth redraws the theme showing, stays for later, and leaves off alone', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'depth-black' })
  expect(log).toEqual(['Nord'])
  expect((await $.command.run(typed('ember'))).text).toBe('Ember is on (black).')
  await $.command.run(typed('off'))
  await $.command.run(typed('darker'))
  expect(log).toEqual(['Nord', 'Ember', 'clear'])
  await ui.unmount()
})

test('only the two terminal themes change the font, and only one has stars', () => {
  for (const one of THEMES) {
    const { look } = buildLook(one, 'darker')
    expect(look.style?.Text !== undefined).toBe(one.id === 'terminal' || one.id === 'night-sky')
    expect(look.backdrop !== undefined).toBe(one.id === 'night-sky')
  }
})
