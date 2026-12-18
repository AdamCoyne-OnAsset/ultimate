import { expect, it } from 'vitest'
import { plainText } from '../lib/plain-text.shared.ts'

it('flattens a Markdown question into one plain line', () => {
  expect(plainText('Land it?')).toBe('Land it?')
  expect(
    plainText('**Post this?**\n\n> Hi team,\n> the `fix` is [here](https://x.y).\n\n- a\n- b'),
  ).toBe('Post this? Hi team, the fix is here. a b')
})
