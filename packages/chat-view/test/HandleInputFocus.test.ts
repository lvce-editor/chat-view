import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleInputFocus from '../src/parts/HandleInputFocus/HandleInputFocus.ts'

test.each([
  { description: 'set input focus for composer', expected: { focus: 'composer', focused: true }, target: 'composer' },
  { description: 'set focused false for unknown element', expected: { focused: false }, target: 'other' },
  { description: 'set list focus for session element', expected: { focus: 'list', focused: true, listFocusedIndex: 0 }, target: 'session:session-1' },
  { description: 'set header focus for session debug action', expected: { focus: 'header', focused: true }, target: 'session-debug' },
  { description: 'set send button focus for send', expected: { focus: 'send-button', focused: true }, target: 'send' },
] as const)('handleInputFocus should $description', async ({ expected, target }) => {
  const state = createDefaultState()
  const result = await HandleInputFocus.handleInputFocus(state, target)
  expect(result).toEqual({ ...state, ...expected })
})

test('handleInputFocus should set list focus with -1 for chat list container', async () => {
  const state = {
    ...createDefaultState(),
    listFocusedIndex: 0,
    listFocusOutline: true,
  }
  const result = await HandleInputFocus.handleInputFocus(state, 'chat-list')
  expect(result).toEqual({
    ...state,
    focus: 'list',
    focused: true,
    listFocusedIndex: -1,
    listFocusOutline: false,
  })
})

test('handleInputFocus should set header focus for header action', async () => {
  const state = createDefaultState()
  const result = await HandleInputFocus.handleInputFocus(state, 'settings')
  expect(result).toEqual({
    ...state,
    focus: 'header',
    focused: true,
  })
})
