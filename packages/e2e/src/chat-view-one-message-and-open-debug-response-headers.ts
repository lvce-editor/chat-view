import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view-one-message-and-open-debug-response-headers'

export const test: Test = async ({ Chat, ChatDebug, Command, expect, FileSystem, Locator }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.handleInput('hello from e2e')
  await Chat.handleSubmit()
  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const firstMessage = messages.nth(0)
  await expect(firstMessage).toHaveText('hello from e2e')
  const secondMessage = messages.nth(1)
  await expect(secondMessage).toHaveText('Mock AI response: I received "hello from e2e".')
  await Command.execute(`Chat.openDebugView`)
  const rows = Locator('.TableBody .TableRow')
  await expect(rows).toHaveCount(1)
  await ChatDebug.selectEventRow(0)

  // act
  await Command.execute('ChatDebug.handleInput', 'detailTab', 'headers', false)

  // assert
  const preview = Locator('.ChatDebugViewDetailsBottom')
  await expect(preview).toBeVisible()
  // TODO should show only plaintext
  // await expect(preview).toHaveText('Mock AI response: I received "hello from e2e".')
}
