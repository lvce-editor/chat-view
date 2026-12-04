import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.send-message-then-hide-and-show'

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator, SideBar }) => {
  // arrange
  await SideBar.hide()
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
  await Chat.handleClickBack()
  const chatListItems = Locator('.ChatList .ChatListItem')
  await Command.execute('Layout.hideSecondarySideBar')

  // act
  await Command.execute('Layout.showSecondarySideBar')

  // assert
  await expect(chatListItems).toHaveCount(1)
}
