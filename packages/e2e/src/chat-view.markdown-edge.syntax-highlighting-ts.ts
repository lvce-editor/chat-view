import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.markdown-edge.syntax-highlighting-ts'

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
  await Command.execute('Chat.registerMockResponse', {
    text: '```ts\ninterface User {\n  readonly name: string\n}\n\nconst user = "chat-view" as const\n```',
  })
  await Chat.handleInput('show ts code block')
  await Chat.handleSubmit()
  await Chat.rerender()

  const messages = Locator('.ChatMessages .Message')
  const codeBlocks = Locator('.ChatMessages .Message pre code')
  const tsKeywords = Locator('.ChatMessages .Message pre code .TokenKeyword')
  const tsStrings = Locator('.ChatMessages .Message pre code .TokenString')
  await expect(messages).toHaveCount(2)
  await expect(codeBlocks).toHaveCount(1)
  await expect(tsKeywords).toHaveCount(6)
  const tsKeyword0 = tsKeywords.nth(0)
  await expect(tsKeyword0).toHaveText('interface')
  const tsKeyword1 = tsKeywords.nth(1)
  await expect(tsKeyword1).toHaveText('readonly')
  const tsKeyword2 = tsKeywords.nth(2)
  await expect(tsKeyword2).toHaveText('string')
  const tsKeyword3 = tsKeywords.nth(3)
  await expect(tsKeyword3).toHaveText('const')
  const tsKeyword4 = tsKeywords.nth(4)
  await expect(tsKeyword4).toHaveText('as')
  const tsKeyword5 = tsKeywords.nth(5)
  await expect(tsKeyword5).toHaveText('const')
  await expect(tsStrings).toHaveCount(1)
  await expect(tsStrings).toHaveText('"chat-view"')
}
