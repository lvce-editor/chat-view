import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.git-branch-picker-open-close-commands'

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
  const picker = Locator('.ChatGitBranchPicker')
  await expect(picker).toBeVisible()

  await Command.execute('Chat.closeGitBranchPicker')
  await expect(picker).toHaveCount(0)
}
