import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-text-file'

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-text-file', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const attachments = Locator('.ChatComposerAttachments')
  const attachment = Locator('.ChatComposerAttachment')
  const removeButton = Locator('.ChatComposerAttachmentRemoveButton')
  const file = new File(['hello from text file'], 'notes.txt', { type: 'text/plain' })

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession([{ file, kind: 'file', type: file.type }])
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)

  await expect(attachments).toBeVisible()
  await expect(attachment).toHaveCount(1)
  await expect(removeButton).toHaveCount(1)
  const firstAttachment = attachment.nth(0)
  await expect(firstAttachment).toHaveText('xText file · notes.txt')
}
