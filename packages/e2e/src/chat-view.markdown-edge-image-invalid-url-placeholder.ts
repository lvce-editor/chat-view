import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.markdown-edge-image-invalid-url-placeholder'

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
  await Command.execute('Chat.registerMockResponse', { text: '![This is an image](http://invalid-url)' })
  await Chat.handleInput('show markdown image')

  await Chat.handleSubmit()
  await Chat.rerender()

  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const images = Locator('.ChatMessages .Message img')
  await expect(images).toHaveCount(1)
  await expect(images).toHaveAttribute('alt', 'This is an image (Image preview could not be loaded)')
  const message1 = messages.nth(1)
  await expect(message1).toContainText('Image preview could not be loaded')
}
