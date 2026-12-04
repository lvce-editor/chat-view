import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ChatState } from '../ChatState/ChatState.ts'

export const openDebugView = async (state: ChatState): Promise<ChatState> => {
  const { selectedSessionId } = state
  if (!selectedSessionId) {
    return state
  }

  await RendererWorker.invoke(`Main.openUri`, `chat-debug://${selectedSessionId}`)

  return state
}
