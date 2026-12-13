import { defineEntry } from '@earendil-works/pi-durable'
import type { Failure } from './refs.ts'

export const FailureEntry = defineEntry<Failure>('watchdog.failure')

export const StandingFailureEntry = defineEntry<Failure>('watchdog.standing-failure')

export const LeftOutEntry = defineEntry<{ entries: number[] }>('watchdog.left-out')

export const UsageLimitEntry = defineEntry<{ key: string }>('watchdog.usage-limit')
