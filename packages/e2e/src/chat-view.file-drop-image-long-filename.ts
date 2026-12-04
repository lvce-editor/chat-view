import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-image-long-filename'

const svgContent = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>'

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-image-long-filename', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const attachment = Locator('.ChatComposerAttachment')
  const attachmentLabel = Locator('.ChatComposerAttachmentLabel')
  const preview = Locator('.ChatComposerAttachmentPreview')
  const file = new File([svgContent], 'image-with-a-very-long-filename-that-should-still-render-correctly-in-the-chat-composer-preview-state.svg', {
    type: 'image/svg+xml',
  })

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession([{ file, kind: 'file', type: file.type }])
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)

  await expect(attachment).toHaveCount(1)
  const firstAttachmentLabel = attachmentLabel.nth(0)
  await expect(firstAttachmentLabel).toHaveText(`Image · ${file.name}`)
  await expect(preview).toHaveCount(1)
}
