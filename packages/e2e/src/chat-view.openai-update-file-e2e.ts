import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.openai-update-file-e2e'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  const tmpDir = await FileSystem.getTmpDir()
  // create index.html with initial content
  await FileSystem.writeFile(`${tmpDir}/index.html`, 'hello world')
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()
  await Chat.setStreamingEnabled(true)
  await Chat.useMockApi()
  await Chat.handleModelChange('openapi/gpt-4.1-mini')
  await Chat.mockOpenApiStreamReset()

  const workspaceUri = `file://${tmpDir}`

  const sseResponseParts = [
    {
      eventId: 1,
      sessionId: '01',
      timestamp: new Date().toISOString(),
      type: 'sse-response-completed',
      value: {
        response: {
          background: false,
          completed_at: 1,
          created_at: 1,
          error: null,
          id: 'resp_01',
          model: 'gpt-4.1-mini-2025-04-14',
          output: [
            {
              arguments: '{}',
              call_id: 'call_01',
              id: 'fc_01',
              name: 'getWorkspaceUri',
              status: 'completed',
              type: 'function_call',
            },
            {
              arguments: JSON.stringify({ uri: `${workspaceUri}/index.html` }),
              call_id: 'call_02',
              id: 'fc_02',
              name: 'read_file',
              status: 'completed',
              type: 'function_call',
            },
            {
              arguments: JSON.stringify({ content: 'hello updated', path: 'index.html' }),
              call_id: 'call_03',
              id: 'fc_03',
              name: 'write_file',
              status: 'completed',
              type: 'function_call',
            },
          ],
          status: 'completed',
          text: {
            format: {
              type: 'text',
            },
            verbosity: 'medium',
          },
        },
        sequence_number: 1,
        type: 'response.completed',
      },
    },
  ]

  for (const responsePart of sseResponseParts) {
    await Chat.mockOpenApiStreamPushChunk(`data: ${JSON.stringify(responsePart)}\n\n`)
  }
  await Chat.mockOpenApiStreamPushChunk('data: [DONE]\n\n')
  await Chat.mockOpenApiStreamFinish()

  await Chat.handleInput('Please update index.html to say hello updated')
  await Chat.handleSubmit()

  const messages = Locator('.ChatMessages .Message')
  await expect(messages).toHaveCount(2)
  const message0 = messages.nth(0)
  await expect(message0).toHaveText('Please update index.html to say hello updated')
  const message1 = messages.nth(1)
  await expect(message1).toContainText('write_file index.html')
  await expect(message1).toContainText('+1')
  await expect(message1).toContainText('-1')

  const sendButton = Locator('.ChatSendArea button[name="send"]')
  await expect(sendButton).toBeVisible()

  const newContent = await FileSystem.readFile(`${tmpDir}/index.html`)
  if (newContent !== 'hello updated') {
    throw new Error(`Expected updated file content to be "hello updated", got "${newContent}"`)
  }
}
