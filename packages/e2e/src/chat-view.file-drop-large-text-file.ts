import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-view.file-drop-large-text-file'

const megabyte = 1024 * 1024
const fileSizeInMegabytes = 100

const createLargeTextFile = (): File => {
  const oneMegabyteChunk = new TextEncoder().encode('a'.repeat(megabyte))
  const chunks = Array.from<BlobPart>({ length: fileSizeInMegabytes }).fill(oneMegabyteChunk)
  return new File(chunks, 'large-notes.txt', { type: 'text/plain' })
}

export const test: Test = async ({ Chat, Command, DragAndDrop, expect, Locator }) => {
  await Chat.show()
  await Chat.reset()
  await Chat.openMockSession('session-file-drop-large-text-file', [])

  const composer = Locator('.ChatInputBox[name="composer"]')
  const attachments = Locator('.ChatComposerAttachments')
  const attachment = Locator('.ChatComposerAttachment')
  const file = createLargeTextFile()

  await expect(composer).toBeVisible()

  const dropId = await DragAndDrop.createDropSession([{ file, kind: 'file', type: file.type }])
  await Command.execute('Chat.handleDropFiles', 'composer-drop-target', dropId)

  await expect(attachments).toBeVisible()
  await expect(attachment).toHaveCount(1)
  const firstAttachment = attachment.nth(0)
  await expect(firstAttachment).toHaveText('xText file · large-notes.txt')
}
