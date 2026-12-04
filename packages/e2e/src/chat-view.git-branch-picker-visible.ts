import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.git-branch-picker-visible'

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

  const focusRoot = Locator('.Chat.ChatFocus')
  await expect(focusRoot).toBeVisible()

  const toggle = Locator('[name="git-branch-picker-toggle"]')
  await expect(toggle).toBeVisible()
  await expect(toggle).toContainText('main')
}
