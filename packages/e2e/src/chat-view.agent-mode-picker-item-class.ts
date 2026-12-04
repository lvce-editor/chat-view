import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.agent-mode-picker-item-class'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()

  await Command.execute('Chat.handleClick', 'agent-mode-picker-toggle')

  const listItems = Locator('.ChatOverlays ul.ChatModelPickerList > li.ChatModelPickerItem')
  const selectedListItem = Locator('.ChatOverlays ul.ChatModelPickerList > li.ChatModelPickerItemSelected')

  await expect(listItems).toHaveCount(2)
  const listItem0 = listItems.nth(0)
  await expect(listItem0).toHaveText('Agent')
  const listItem1 = listItems.nth(1)
  await expect(listItem1).toHaveText('Plan')
  await expect(selectedListItem).toHaveCount(1)
  await expect(selectedListItem).toHaveText('Agent')
}
