import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.openai-read-file-missing-file-error-rendering'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Command, expect, Locator }) => {
  const missingPath = 'src/does-not-exist.txt'
  const errorMessage = `File not found: ${missingPath}`

  await Command.execute('Chat.openMockSession', 'session-read-file-missing', [
    {
      id: 'message-user-1',
      role: 'user',
      text: 'please read src/does-not-exist.txt',
      time: '08:12 PM',
    },
    {
      id: 'message-assistant-1',
      inProgress: false,
      role: 'assistant',
      text: 'I could not read that file.',
      time: '08:12 PM',
      toolCalls: [
        {
          arguments: JSON.stringify({
            path: missingPath,
          }),
          errorMessage,
          id: 'call_01',
          name: 'read_file',
          status: 'not-found',
        },
      ],
    },
  ])

  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const message0 = messages.nth(0)
  await expect(message0).toHaveText('please read src/does-not-exist.txt')
  const message1 = messages.nth(1)
  await expect(message1).toContainText('I could not read that file.')
  await expect(message1).toContainText('read_file does-not-exist.txt')
  await expect(message1).toContainText(`(error: ${errorMessage})`)
  const message1OrderedListItem = message1.locator('.ChatOrderedListItem')
  await expect(message1OrderedListItem).toHaveAttribute('title', missingPath)
}
