import { expect, test } from '@jest/globals'
import type { ChatToolCall } from '../src/parts/ChatMessage/ChatMessage.ts'
import { getToolCallStatusLabel } from '../src/parts/GetToolCallStatusLabel/GetToolCallStatusLabel.ts'

const createToolCall = (overrides: Partial<ChatToolCall>): ChatToolCall => {
  return {
    arguments: '{}',
    name: 'read_file',
    ...overrides,
  }
}

test('getToolCallStatusLabel should return empty label when status is undefined', () => {
  const toolCall = createToolCall({})

  const result = getToolCallStatusLabel(toolCall)

  expect(result).toBe('')
})

test('getToolCallStatusLabel should return not-found error message when available', () => {
  const toolCall = createToolCall({
    errorMessage: 'File not found: src/missing.html',
    status: 'not-found',
  })

  const result = getToolCallStatusLabel(toolCall)

  expect(result).toBe(' (error: File not found: src/missing.html)')
})

test.each([
  { description: 'return not-found label without message', expected: ' (not-found)', fields: { status: 'not-found' } },
  {
    description: 'return error label with message',
    expected: ' (error: file is outside workspace)',
    fields: {
      errorMessage: 'file is outside workspace',
      status: 'error',
    },
  },
  { description: 'return generic error label without message', expected: ' (error)', fields: { status: 'error' } },
  { description: 'return empty label for success status', expected: '', fields: { status: 'success' } },
  { description: 'return in progress label', expected: ' (in progress)', fields: { status: 'in-progress' } },
] as const)('getToolCallStatusLabel should $description', ({ expected, fields }) => {
  const result = getToolCallStatusLabel(createToolCall(fields))
  expect(result).toBe(expected)
})

test('getToolCallStatusLabel should return canceled label', () => {
  const toolCall = createToolCall({ status: 'canceled' })

  const result = getToolCallStatusLabel(toolCall)

  expect(result).toBe(' (canceled)')
})
