import type { ChatState } from '../ChatState/ChatState.ts'
import * as InputName from '../InputName/InputName.ts'

export const handleDragEnter = async (state: ChatState, name: string, hasFiles = true): Promise<ChatState> => {
  const { composerDropActive, composerDropEnabled } = state
  if (!composerDropEnabled || !hasFiles || composerDropActive || name !== InputName.ComposerDropTarget) {
    return state
  }
  return {
    ...state,
    composerDropActive: true,
  }
}
