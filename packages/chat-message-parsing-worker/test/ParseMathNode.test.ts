import { expect, test } from '@jest/globals'
import { ChatMathWorker } from '@lvce-editor/rpc-registry'
import { parseMathNode } from '../src/parts/ParseMathNode/ParseMathNode.ts'

test('parseMathNode should replace inline math, including nested math, and keep the order', async () => {
  using mockRpc = ChatMathWorker.registerMockRpc({
    'ChatMath.getMathInlineDom': (node: { readonly text: string }) => [{ text: node.text, type: 12 }],
  })
  const first = { displayMode: false, text: 'a', type: 'math-inline' } as const
  const second = { displayMode: false, text: 'b', type: 'math-inline' } as const

  const result = await parseMathNode({
    children: [first, { text: ' and ', type: 'text' }, { children: [second], type: 'bold' }],
    type: 'text',
  })

  expect(result).toStrictEqual({
    children: [
      { dom: [{ text: 'a', type: 12 }], type: 'math-inline-dom' },
      { text: ' and ', type: 'text' },
      { children: [{ dom: [{ text: 'b', type: 12 }], type: 'math-inline-dom' }], type: 'bold' },
    ],
    type: 'text',
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['ChatMath.getMathInlineDom', first],
    ['ChatMath.getMathInlineDom', second],
  ])
})
