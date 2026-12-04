import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-image-preview-overlay-error'

const svgContent = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>'

// Requires the full editor chat integration and its worker commands.
export const skip = 1

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-image-preview-overlay-error', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const overlay = Locator('.ChatComposerAttachmentPreviewOverlay')
  const overlayImage = Locator('.ChatComposerAttachmentPreviewOverlayImage')
  const overlayError = Locator('.ChatComposerAttachmentPreviewOverlayError')
  const imageFile = new File([svgContent], 'photo.svg', { type: 'image/svg+xml' })

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession([{ file: imageFile, kind: 'file', type: imageFile.type }])
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)
  await Command.execute('Chat.showComposerAttachmentPreviewOverlay', 'attachment-1')

  await expect(overlay).toBeVisible()
  await expect(overlayImage).toBeVisible()

  await Command.execute('Chat.handleErrorComposerAttachmentPreviewOverlay')

  await expect(overlayError).toBeVisible()
  await expect(overlayError).toHaveText('Image preview could not be loaded')
}
