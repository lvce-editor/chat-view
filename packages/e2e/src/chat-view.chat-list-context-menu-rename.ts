import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.chat-list-context-menu-rename'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, ContextMenu, expect, FileSystem, Locator }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.useMockApi()
  await Chat.handleInput('hello from e2e')
  await Chat.handleSubmit()
  await Chat.handleClickBack()

  const chatListItems = Locator('.ChatList .ChatListItem')
  const chatListLabels = Locator('.ChatListItemLabel')
  await expect(chatListItems).toHaveCount(1)
  await expect(chatListLabels).toHaveText('Chat 1')

  await Chat.handleChatListContextMenu(0, 70)
  await ContextMenu.selectItem('Rename')

  const renameInput = Locator('.InputBox[name="QuickPickInput"]')
  await expect(renameInput).toBeVisible()
  await expect(renameInput).toHaveValue('Chat 1')

  await renameInput.type('Renamed Chat\n')

  await expect(chatListItems).toHaveCount(1)
  await expect(chatListLabels).toHaveText('Renamed Chat')
}
