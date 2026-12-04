import { RendererWorker } from '@lvce-editor/rpc-registry'

export const handleClickProblems = async (): Promise<void> => {
  await RendererWorker.showPanel()
  await RendererWorker.togglePanelView('Problems')
}
