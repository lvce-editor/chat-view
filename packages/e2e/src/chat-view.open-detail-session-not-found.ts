import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.open-detail-session-not-found'

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  // arrange
  await Chat.show()
  await Chat.reset()

  // act
  await Command.execute('Chat.handleClick', 'session:session-does-not-exist')

  const emptyList = Locator('.ChatListEmpty')
  await expect(emptyList).toBeVisible()
}
