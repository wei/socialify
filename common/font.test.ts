/**
 * @vitest-environment node
 */

import { createElement } from 'react'
import satori from 'satori'
import { describe, expect, test } from 'vite-plus/test'

import { getFont } from '@/common/renderCard'
import { Font } from '@/common/types/configType'

describe('Verify Fonts', () => {
  for (const fontName of Object.values(Font)) {
    for (const weight of [200, 400, 500] as const) {
      test(`Render '${fontName}' at weight ${weight}`, async () => {
        const font = await getFont(fontName, weight)
        const svg = await satori(createElement('div', null, 'Aa'), {
          width: 64,
          height: 32,
          fonts: [font],
        })
        expect(svg).toContain('<path')
      }, 30000) // 30 second timeout for network requests
    }
  }
})
