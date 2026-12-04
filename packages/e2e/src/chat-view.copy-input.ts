import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.copy-input'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, ClipBoard, Command, expect, Locator }) => {
  await Chat.show()
  await ClipBoard.enableMemoryClipBoard()
  const composer = Locator('.ChatInputBox[name="composer"]')
  await expect(composer).toBeVisible()
  await Chat.handleInput('copied text')

  await Chat.handleInputCopy()
  await Command.execute('Chat.clearInput')
  await Chat.handleInputPaste()

  await expect(composer).toHaveValue('copied text')
}
