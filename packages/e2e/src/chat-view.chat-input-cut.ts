import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.chat-input-cut'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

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
  await Chat.handleInputCut()

  // assert
  await ClipBoard.shouldHaveText('abc')
  await expect(composer).toHaveValue('')
}
