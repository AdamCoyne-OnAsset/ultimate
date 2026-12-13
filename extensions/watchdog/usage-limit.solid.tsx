import { CircleSlash } from '@lucide/solid'
import { For, Show } from 'solid-js'
import { Button } from '@/components/ui/button.solid.tsx'
import { Card, ROOT, formatTime, renderEntry, switchConversation, useDocOf } from '@/sdk/solid'
import { ConversationRef } from '../conversations/ui.solid.tsx'
import { UsageLimitEntry } from './entries.shared.ts'
import { UsageLimitsDoc } from './refs.ts'

const day = new Intl.DateTimeFormat([], { weekday: 'short', month: 'short', day: 'numeric' })
const resetLabel = (until: number) => `${day.format(until)} ${formatTime(until)}`

export const UsageLimit = renderEntry(UsageLimitEntry, (props) => {
  const doc = useDocOf(() => ROOT, UsageLimitsDoc)
  const recorded = () => doc()?.limits[props.entry.data.key]
  return (
    <Show when={recorded()}>
      {(limit) => (
        <Card attention class="border-l-destructive/60" data-usage-limit>
          <header class="flex flex-wrap items-center gap-2 border-b border-border/60 px-3 py-2 font-mono text-[0.6875rem] text-muted-foreground">
            <CircleSlash class="size-3.5 text-destructive" />
            <span class="text-foreground">{limit().provider}</span>
            <span>usage limit reached · not retried</span>
            <span class="ml-auto truncate">{limit().model}</span>
          </header>
          <div class="space-y-2 px-3 py-3 text-[0.8125rem] leading-relaxed">
            <p>
              <Show
                when={limit().until}
                fallback="The plan's allowance for this model is used up; the provider gave no reset time."
              >
                {(until) => (
                  <>
                    The plan's allowance for this model is used up until{' '}
                    <span class="text-foreground">{resetLabel(until())}</span>.
                  </>
                )}
              </Show>{' '}
              Switch each conversation below to another model and send it a message to continue, or
              resume it after the reset.
            </p>
            <ul class="space-y-1 font-mono text-[0.6875rem]">
              <For each={limit().conversations} keyed={(conversation) => conversation.id}>
                {(conversation) => (
                  <li>
                    <Button
                      aria-label={`Open #${conversation().id}, stopped by the usage limit`}
                      class="min-w-0 font-[inherit] text-foreground hover:underline"
                      onClick={() => switchConversation(conversation().id)}
                      size={null}
                      variant={null}
                    >
                      <ConversationRef id={conversation().id} title={conversation().title} />
                    </Button>
                  </li>
                )}
              </For>
            </ul>
          </div>
          <footer
            class="border-t border-border/60 px-3 py-1.5 font-mono text-[0.6875rem] text-muted-foreground"
            title={limit().error}
          >
            first hit {formatTime(limit().at)} · {limit().conversations.length} stopped
          </footer>
        </Card>
      )}
    </Show>
  )
})
