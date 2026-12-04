import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.composer-model-select-visible'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, expect, Locator }) => {
  // arrange
  await Chat.show()
  await Chat.reset()

  // assert
  const modelSelect = Locator('.ChatSendArea .Select[name="model"]')
  await expect(modelSelect).toBeVisible()
}
