import { RendererWorker } from '@lvce-editor/rpc-registry'

export const handleClickClose = async (): Promise<void> => {
  await RendererWorker.invoke('Layout.hideSecondarySideBar')
}
