import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.reasoning-picker-select-effort'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Command.execute('Chat.setReasoningPickerEnabled', true)
  await Command.execute('Chat.setReasoningEffort', 'extra-high')
  await Chat.rerender()

  const reasoningPickerToggle = Locator('.ChatSendArea button.ChatSelect[name="reasoning-effort-picker-toggle"]')
  await expect(reasoningPickerToggle).toBeVisible()
  await expect(reasoningPickerToggle).toContainText('Extra High')
}
