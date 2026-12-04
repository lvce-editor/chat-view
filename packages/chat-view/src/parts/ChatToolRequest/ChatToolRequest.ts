import { ChatToolWorker } from '@lvce-editor/rpc-registry'
import type { ChatTool, ExecuteToolOptions } from '../Types/Types.ts'

export const execute = async (name: string, rawArguments: unknown, options: ExecuteToolOptions): Promise<unknown> => {
  return ChatToolWorker.execute(name, rawArguments, options) as Promise<unknown>
}

export const getTools = async (): Promise<readonly ChatTool[]> => {
  return ChatToolWorker.getTools() as Promise<readonly ChatTool[]>
}
