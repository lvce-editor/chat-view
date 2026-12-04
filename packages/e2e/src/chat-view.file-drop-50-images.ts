import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-50-images'

const svgContent = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>'

const createImageFiles = (count: number): readonly File[] => {
  return Array.from({ length: count }, (_, index) => new File([svgContent], `photo-${index + 1}.svg`, { type: 'image/svg+xml' }))
}

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-50-images', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const attachments = Locator('.ChatComposerAttachments')
  const attachment = Locator('.ChatComposerAttachment')
  const files = createImageFiles(50)

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession(files.map((file) => ({ file, kind: 'file' as const, type: file.type })))
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)

  await expect(attachments).toBeVisible()
  await expect(attachment).toHaveCount(50)

  for (const [index, file] of files.entries()) {
    const attachmentIndex = attachment.nth(index)
    await expect(attachmentIndex).toHaveText(`Image · ${file.name}`)
  }
}
