import type { Nodes } from 'mdast'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'

const parser = unified().use(remarkParse).use(remarkGfm)
const blocks = new Set(['root', 'blockquote', 'list', 'listItem', 'table', 'tableRow'])

const textOf = (node: Nodes): string =>
  node.type === 'html'
    ? ''
    : node.type === 'break'
      ? ' '
      : 'value' in node
        ? node.value
        : 'children' in node
          ? node.children.map(textOf).join(blocks.has(node.type) ? ' ' : '')
          : ''

export const plainText = (markdown: string) =>
  textOf(parser.parse(markdown)).replace(/\s+/g, ' ').trim()
