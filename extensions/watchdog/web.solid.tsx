import { attention, defineWebExtension } from '@/sdk/solid'
import { Failure, StandingFailure } from './failure.solid.tsx'
import { UsageLimit } from './usage-limit.solid.tsx'

export default defineWebExtension({
  entries: {
    'watchdog.failure': Failure,
    'watchdog.standing-failure': attention(StandingFailure),
    'watchdog.left-out': () => null,
    'watchdog.usage-limit': attention(UsageLimit),
  },
})
