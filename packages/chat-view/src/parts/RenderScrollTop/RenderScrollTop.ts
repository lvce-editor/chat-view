import { ViewletCommand } from '@lvce-editor/constants'
import type { ChatState } from '../ChatState/ChatState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderScrollTop = (oldState: ChatState, newState: ChatState): RenderCommand => {
  const { messagesScrollTop, uid } = newState
  return [ViewletCommand.SetProperty, uid, '.ChatMessages', 'scrollTop', messagesScrollTop]
}
