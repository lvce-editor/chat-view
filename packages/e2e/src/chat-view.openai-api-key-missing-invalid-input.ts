import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.openai-api-key-missing-invalid-input'

export const skip = 1 // TODO flaky

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()
  await Command.execute('Chat.setUseOwnBackend', false)
  await Chat.handleModelChange('openapi/gpt-4.1-mini')
  await Chat.handleInput('hello from e2e')
  await Chat.handleSubmit()
  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const openAiApiKeyInput = Locator('[name="open-api-api-key"]')
  await expect(openAiApiKeyInput).toBeVisible()

  // act
  await Command.execute('Chat.handleInput', 'open-api-api-key', 'invalid-key')

  // assert invalid input red border
  const invalidOpenAiApiKeyInput = Locator('[name="open-api-api-key"]:invalid')
  const invalidStyledOpenAiApiKeyInput = Locator('[name="open-api-api-key"].InputInvalid')
  await expect(openAiApiKeyInput).toHaveValue('invalid-key')
  await expect(invalidOpenAiApiKeyInput).toBeVisible()
  await expect(invalidStyledOpenAiApiKeyInput).toBeVisible()
}
