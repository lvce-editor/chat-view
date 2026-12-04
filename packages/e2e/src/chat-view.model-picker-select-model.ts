import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.model-picker-select-model'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()

  const toggleButton = Locator('.ChatSendArea button.ChatSelect[name="model-picker-toggle"]')
  const modelPicker = Locator('.ChatModelPicker')
  await Chat.openModelPicker()
  const searchInput = Locator('.ChatModelPicker [name="model-picker-search"]')
  await expect(searchInput).toBeVisible()
  await expect(searchInput).toBeFocused()

  const items = Locator('.ChatModelPicker .ChatModelPickerItem')
  await expect(items).toHaveCount(21)
  const gpt41MiniItem = Locator('.ChatModelPicker .ChatModelPickerItem[data-id="openapi/gpt-4.1-mini"]')
  await expect(gpt41MiniItem).toContainText('GPT-4.1 Mini')
  await Command.execute('Chat.handleClick', 'model-picker-item:openapi/gpt-4.1-mini')

  await expect(modelPicker).toHaveCount(0)
  await expect(toggleButton).toContainText('GPT-4.1 Mini')
}
