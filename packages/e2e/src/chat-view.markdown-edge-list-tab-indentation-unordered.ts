import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.markdown-edge-list-tab-indentation-unordered'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()
  await Chat.setStreamingEnabled(false)
  await Chat.useMockApi()
  await Chat.handleModelChange('openapi/gpt-4.1-mini')
  await Command.execute('Chat.registerMockResponse', { text: '- Root\n\t- Child\n\t\t- Grandchild' })
  await Chat.handleInput('tab indented nested unordered list')

  await Chat.handleSubmit()
  await Chat.rerender()

  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const depth3 = Locator('.ChatMessages .Message ul ul ul')
  await expect(depth3).toHaveCount(1)
}
