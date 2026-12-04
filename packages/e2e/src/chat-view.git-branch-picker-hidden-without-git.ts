import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.git-branch-picker-hidden-without-git'

export const test: Test = async ({ Chat, Command, expect, FileSystem, Locator }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await Command.execute('Workspace.setUri', tmpDir)
  await Chat.show()
  await Chat.reset()

  await Command.execute('Chat.openMockSession', 'session-1', [], {
    workspaceUri: `file://${tmpDir}`,
  })
  await Command.execute('Chat.handleClick', 'toggle-chat-focus')

  const toggle = Locator('[name="git-branch-picker-toggle"]')
  await expect(toggle).toHaveCount(0)
}
