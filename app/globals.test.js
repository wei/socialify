import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { expect, test } from 'vite-plus/test'

const css = readFileSync(resolve('app/globals.css'), 'utf8')

function themeBlock(name) {
  const pattern = new RegExp(
    `@plugin "daisyui/theme" \\{[^}]*name: "${name}";[^}]*\\}`
  )
  return css.match(pattern)?.[0] ?? ''
}

test('uses the light theme by default and the dark theme for dark devices', () => {
  const light = themeBlock('light')
  const dark = themeBlock('dark')

  expect(light).toContain('default: true;')
  expect(light).toContain('prefersdark: false;')
  expect(light).toContain('color-scheme: light;')

  expect(dark).toContain('default: false;')
  expect(dark).toContain('prefersdark: true;')
  expect(dark).toContain('color-scheme: dark;')
})

test('switches the page background gradient with the device color scheme', () => {
  expect(css).toMatch(
    /\.socialify-bg\s*\{\s*background:\s*linear-gradient\(to right, #f5f3ff/
  )
  expect(css).toMatch(
    /@media \(prefers-color-scheme: dark\)\s*\{\s*\.socialify-bg\s*\{\s*background:\s*linear-gradient\(to right, #231e43/
  )
})
