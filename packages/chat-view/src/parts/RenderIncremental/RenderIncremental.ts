import { ViewletCommand } from '@lvce-editor/constants'
import { diffTree } from '@lvce-editor/virtual-dom-worker'
import type { ChatState } from '../ChatState/ChatState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { renderItems } from '../RenderItems/RenderItems.ts'

const getSelectedSessionToolCallSignature = (state: ChatState): string => {
  if (!state.selectedSessionId) {
    return ''
  }
  const selectedSession = state.sessions.find((session) => session.id === state.selectedSessionId)
  const selectedMessages = state.messages.length > 0 ? state.messages : selectedSession?.messages || []
  return selectedMessages.map((message) => `${message.id}:${JSON.stringify(message.toolCalls || [])}`).join('|')
}

export const renderIncremental = (oldState: ChatState, newState: ChatState): RenderCommand => {
  const oldToolCallSignature = getSelectedSessionToolCallSignature(oldState)
  const newToolCallSignature = getSelectedSessionToolCallSignature(newState)
  if (oldToolCallSignature !== newToolCallSignature) {
    return renderItems(oldState, newState)
  }
  const oldDom = renderItems(oldState, oldState)[2]
  const newDom = renderItems(newState, newState)[2]
  const patches = diffTree(oldDom, newDom)
  return [ViewletCommand.SetPatches, newState.uid, patches]
}
