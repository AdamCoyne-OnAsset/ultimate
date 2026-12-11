import type { ConversationId } from '@earendil-works/pi-durable'
export const topLevelRows = <T extends { id: number; parentConversationId?: ConversationId }>(
  conversations: readonly T[],
  unlisted: ReadonlySet<number>,
) =>
  conversations.filter(
    (conversation) =>
      conversation.parentConversationId === undefined && !unlisted.has(conversation.id),
  )

export function openFlights(
  roots: readonly ConversationId[],
  continued: readonly ConversationId[],
  branches: ReadonlyMap<ConversationId, readonly ConversationId[]>,
  hidden: ReadonlySet<number>,
  open: (id: ConversationId) => boolean,
) {
  const result = new Set<ConversationId>()
  const visit = (parent: ConversationId) => {
    for (const id of branches.get(parent) ?? []) {
      if (hidden.has(id)) continue
      if (open(id)) result.add(id)
      visit(id)
    }
  }
  for (const id of roots) visit(id)
  for (const id of continued) {
    if (hidden.has(id) || roots.includes(id)) continue
    if (open(id)) result.add(id)
    visit(id)
  }
  return result
}
