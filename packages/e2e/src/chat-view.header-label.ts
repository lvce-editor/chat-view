import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.header-label'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, expect, Locator }) => {
  // arrange
  await Chat.show()

  // assert
  const label = Locator('.ChatHeader .Label')
  await expect(label).toHaveText('Chat')
  await expect(label).toHaveCSS('text-decoration', 'underline')
  await expect(label).toHaveCSS('text-decoration-underline-offset', '4px')
}
