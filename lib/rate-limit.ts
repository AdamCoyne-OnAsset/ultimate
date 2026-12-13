import type { AssistantMessage } from '@earendil-works/pi-ai'
import { isRetryableAssistantError } from '@earendil-works/pi-ai/utils/retry'

export const rateLimited = (error: string) =>
  /(?<![a-z0-9])429(?![a-z0-9])|rate.?limit|too many requests/i.test(error) &&
  isRetryableAssistantError({ stopReason: 'error', errorMessage: error } as AssistantMessage)

// Pi upstream: @earendil-works/pi-claude-code@0.1.0 src/billing.ts (patched) — usageLimitError words a rejected plan limit "Claude Code usage limit reached: quota exceeded until <ISO time> (…)".
export function usageLimit(error: string) {
  if (!/usage limit reached/i.test(error)) return undefined
  const until = Date.parse(/ until (\S+Z)\b/.exec(error)?.[1] ?? '')
  return Number.isNaN(until) ? {} : { until }
}
