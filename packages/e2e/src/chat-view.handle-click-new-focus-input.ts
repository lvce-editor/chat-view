import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.handle-click-new-focus-input'

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()

  // act
  await Chat.handleClickNew()

  // assert
  const composer = Locator('.ChatInputBox[name="composer"]')
  await expect(composer).toBeFocused()
}
