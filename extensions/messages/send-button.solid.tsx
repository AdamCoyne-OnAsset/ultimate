import { Button } from '@/components/ui/button.solid.tsx'
import { cn } from '@/sdk/solid'

export type Phase = 'answering' | 'sending' | 'sent'

export function SendButton(props: {
  messageId: number
  phase: Phase
  disabled: boolean
  label: string
  onSend: () => void
}) {
  const answering = () => props.phase === 'answering'
  const status = () => (props.phase === 'sent' ? 'Sent' : 'Sending…')
  return (
    <Button
      size="sm"
      variant={answering() ? 'default' : 'outline'}
      data-send={props.phase}
      aria-label={`${answering() ? props.label : status()}: answer to message ${props.messageId}`}
      disabled={props.disabled || !answering()}
      onClick={() => props.onSend()}
      class={cn(
        'touch-manipulation max-md:h-11 max-md:px-4',
        !answering() &&
          'border-brand/50 bg-brand/10 text-foreground dark:border-brand/50 dark:bg-brand/10',
        props.phase === 'sent' && 'disabled:opacity-100',
      )}
    >
      <span class="grid">
        <span
          class={cn('col-start-1 row-start-1 text-center', answering() && 'invisible')}
          aria-hidden={answering() ? 'true' : 'false'}
        >
          {status()}
        </span>
        <span
          class={cn('col-start-1 row-start-1 text-center', !answering() && 'invisible')}
          aria-hidden={answering() ? 'false' : 'true'}
        >
          {props.label}
        </span>
      </span>
    </Button>
  )
}
