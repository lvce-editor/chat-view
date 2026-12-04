import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-1000-images'

const svgContent = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>'

const createImageFiles = (count: number): readonly File[] => {
  return Array.from({ length: count }, (_, index) => new File([svgContent], `photo-${index + 1}.svg`, { type: 'image/svg+xml' }))
}

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-1000-images', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const attachments = Locator('.ChatComposerAttachments')
  const attachment = Locator('.ChatComposerAttachment')
  const files = createImageFiles(1000)

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession(files.map((file) => ({ file, kind: 'file' as const, type: file.type })))
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)

  await expect(attachments).toBeVisible()
  await expect(attachment).toHaveCount(1000)
  const firstAttachment = attachment.nth(0)
  await expect(firstAttachment).toHaveText('Image · photo-1.svg')
  const attachment999 = attachment.nth(999)
  await expect(attachment999).toHaveText('Image · photo-1000.svg')
}
