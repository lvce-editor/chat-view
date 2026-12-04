import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.delete-session'

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()
  const chatListItems = Locator('.ChatList .ChatListItem')
  await Chat.handleInput('first session message')
  await Chat.handleSubmit()
  await Chat.handleClickBack()
  await expect(chatListItems).toHaveCount(1)

  // act
  await Chat.deleteSessionAtIndex(0)

  // assert
  await expect(chatListItems).toHaveCount(0)
}
