/** Watchdog failure cards: the failed conversation, error, last step and retry outcome. */
import type { ConversationId } from '@earendil-works/pi-durable'
import { docRef } from '../../shared/extension-api.ts'
export type Failure = {
  conversation: ConversationId
  title: string
  error: string
  step: string
  hint?: string
  retried: boolean
  /** How many automatic continuations ran before this report, when more than one. */
  retries?: number
}

/**
 * A usage limit that ended runs: `provider` refused `model` because the plan's allowance (or its credits) is used up,
 * until `until` (ms) when the provider says. Runs that hit it are not retried; `conversations` lists each, first hit
 * first. Keyed by `key` in `UsageLimitsDoc`.
 */
export type UsageLimit = {
  key: string
  provider: string
  model: string
  error: string
  at: number
  until?: number
  conversations: { id: ConversationId; title: string }[]
}

/** On conversation 1: the recent usage limits by key, newest last; a `watchdog.usage-limit` card names its key. */
export const UsageLimitsDoc = docRef<{ limits: Record<string, UsageLimit> }>(
  'watchdog.usage-limits',
)
