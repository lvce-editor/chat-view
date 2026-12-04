import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.chat-input-copy'

export const test: Test = async ({ Chat, ClipBoard, Command, expect, FileSystem, Locator }) => {
  // arrange
  await ClipBoard.enableMemoryClipBoard()
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  const composer = Locator('.ChatInputBox[name="composer"]')
  await expect(composer).toBeVisible()
  await Chat.handleInput('abc')

  // act
  await Chat.handleInputCopy()

  // assert
  // TODO
  // await ClipBoard.shouldHaveText('abc')
}
