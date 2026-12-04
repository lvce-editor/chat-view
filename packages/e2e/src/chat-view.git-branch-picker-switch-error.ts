import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.git-branch-picker-switch-error'

const repoUri = new URL('../../..', import.meta.url).href

export const test: Test = async ({ Chat, Command, expect, Locator }) => {
  await Command.execute('Workspace.setUri', repoUri)
  await Chat.show()
  await Chat.reset()

  await Command.execute('Chat.openMockSession', 'session-1', [], {
    branchName: 'main',
    workspaceUri: repoUri,
  })
  await Command.execute('Chat.handleClick', 'toggle-chat-focus')

  await Command.execute('Chat.openGitBranchPicker')
  await Command.execute('Chat.handleClick', 'git-branch-picker-item:main')

  const errorMessage = Locator('.ChatGitBranchPickerErrorMessage')
  await expect(errorMessage).toBeVisible()
  await expect(errorMessage).toContainText('Failed to switch to branch "')
}
