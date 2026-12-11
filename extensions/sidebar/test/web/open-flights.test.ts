import { expect, it } from 'vitest'
import type { ConversationId } from '@earendil-works/pi-durable'
import { openFlights } from '../../listed.web.ts'

const ids = (...values: number[]) => values as ConversationId[]
const branches = new Map([
  [1 as ConversationId, ids(10, 11)],
  [40 as ConversationId, ids(41)],
])

it('lists a continued conversation and its branches in flight, though no root reaches them', () => {
  const open = openFlights(ids(1), ids(40, 50), branches, new Set(ids(50)), (id) => id !== 11)
  expect([...open].toSorted((a, b) => a - b)).toEqual([10, 40, 41])
})

it('drops a continued conversation once it is no longer open', () => {
  const open = openFlights(ids(1), ids(40), branches, new Set(), (id) => id !== 40)
  expect([...open].toSorted((a, b) => a - b)).toEqual([10, 11, 41])
})
