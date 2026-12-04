import type { ChatState } from '../ChatState/ChatState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: ChatState, newState: ChatState): RenderCommand
}
