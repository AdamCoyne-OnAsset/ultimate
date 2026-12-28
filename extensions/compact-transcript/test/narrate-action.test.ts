import { expect, it } from 'vitest'
import { actions } from '../server.ts'
import type { ActionContext } from '../../../server/actions.ts'

it('asks for the live line with thinking off, so thinking cannot use up its small token limit', async () => {
  const asked: unknown[] = []
  const conversations = {
    summaryModel: async () => ({ provider: 'p', id: 'm', thinking: 'low' }),
    askSummaryModel: async (...args: unknown[]) => {
      asked.push(args[4])
      return { provider: 'p', model: 'm', text: 'Reading the file', stopReason: 'stop' }
    },
  }
  const ctx = {
    host: {
      need: () => conversations,
      resource: <T>(_name: string, create: () => T) => create(),
      onClose() {},
    },
    signal: new AbortController().signal,
  } as unknown as ActionContext
  expect(await actions.narrate({ runKey: 'run:1', phase: 'Reading', steps: [] }, ctx)).toEqual({
    ok: true,
    line: 'Reading the file',
  })
  expect(asked).toEqual([{ model: { provider: 'p', id: 'm', thinking: 'off' }, maxTokens: 96 }])
})
