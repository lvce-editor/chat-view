import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.chat-list-time-setting'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('Chat A', [{ id: 'message-1', role: 'assistant', text: 'Done', time: '10:30' }])
  await Chat.openMockSession('Chat B', [])
  await Chat.handleClickBack()

  const sessionTimes = Locator('.ChatListItemTime')
  await expect(sessionTimes).toHaveCount(2)
  const sessionTime0 = sessionTimes.nth(0)
  await expect(sessionTime0).toHaveText('10:30')
  const sessionTime1 = sessionTimes.nth(1)
  await expect(sessionTime1).toHaveText('n/a')

  await Command.execute('Chat.setShowChatListTime', false)

  await expect(sessionTimes).toHaveCount(0)
}
