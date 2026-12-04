import type { ChatState } from '../ChatState/ChatState.ts'
import { applyResponsivePickerState } from '../ApplyResponsivePickerState/ApplyResponsivePickerState.ts'
import { getComposerAttachmentsHeight } from '../GetComposerAttachmentsHeight/GetComposerAttachmentsHeight.ts'
import { getComposerHeight } from '../GetComposerHeight/GetComposerHeight.ts'

type GetComposerHeightFn = (state: ChatState, value: string, width: number) => Promise<number>

interface Dimensions {
  readonly height?: number
  readonly width?: number
  readonly x?: number
  readonly y?: number
}

export const resize = async (
  state: ChatState,
  dimensions: Dimensions,
  getComposerHeightFn: GetComposerHeightFn = getComposerHeight,
): Promise<ChatState> => {
  const { width } = state
  const mergedState = {
    ...state,
    ...dimensions,
  }
  const nextState = dimensions.width === undefined ? mergedState : applyResponsivePickerState(mergedState)
  const closedNextState =
    dimensions.width === undefined
      ? nextState
      : {
          ...nextState,
          agentModePickerOpen: !nextState.hiddenPrimaryControls.includes('agent-mode-picker-toggle') && nextState.agentModePickerOpen,
          modelPickerOpen: !nextState.hiddenPrimaryControls.includes('model-picker-toggle') && nextState.modelPickerOpen,
          reasoningEffortPickerOpen:
            !nextState.hiddenPrimaryControls.includes('reasoning-effort-picker-toggle') && nextState.reasoningEffortPickerOpen,
          runModePickerOpen: !nextState.hiddenPrimaryControls.includes('run-mode-picker-toggle') && nextState.runModePickerOpen,
        }
  const { composerAttachments, composerValue, width: nextWidth } = closedNextState
  if (composerValue && dimensions.width !== undefined && dimensions.width !== width) {
    return {
      ...closedNextState,
      composerAttachmentsHeight: getComposerAttachmentsHeight(composerAttachments, nextWidth),
      composerHeight: await getComposerHeightFn(closedNextState, composerValue, nextWidth),
    }
  }
  if (dimensions.width !== undefined && dimensions.width !== width && composerAttachments.length > 0) {
    return {
      ...closedNextState,
      composerAttachmentsHeight: getComposerAttachmentsHeight(composerAttachments, nextWidth),
    }
  }
  return closedNextState
}
