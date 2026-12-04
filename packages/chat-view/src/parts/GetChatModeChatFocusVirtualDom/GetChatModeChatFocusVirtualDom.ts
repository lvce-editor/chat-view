import { AriaRoles, type VirtualDomNode, mergeClassNames, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { AgentMode } from '../AgentMode/AgentMode.ts'
import type { AuthUserState } from '../AuthUserState/AuthUserState.ts'
import type { ChatMessage } from '../ChatMessage/ChatMessage.ts'
import type { ChatModel } from '../ChatModel/ChatModel.ts'
import type { ChatSession } from '../ChatSession/ChatSession.ts'
import type { ComposerAttachment } from '../ComposerAttachment/ComposerAttachment.ts'
import type { ComposerPrimaryControl } from '../ComposerPrimaryControls/ComposerPrimaryControls.ts'
import type { GitBranch } from '../GitBranch/GitBranch.ts'
import type { ParsedMessage } from '../ParsedMessage/ParsedMessage.ts'
import type { Project } from '../Project/Project.ts'
import type { ReasoningEffort } from '../ReasoningEffort/ReasoningEffort.ts'
import type { RunMode } from '../RunMode/RunMode.ts'
import type { TodoListItem } from '../TodoListItem/TodoListItem.ts'
import { canCreatePullRequest } from '../CanCreatePullRequest/CanCreatePullRequest.ts'
import * as Strings from '../ChatStrings/ChatStrings.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getChatSendAreaDom } from '../GetChatDetailsDom/GetChatDetailsDom.ts'
import { getChatHeaderDomFocusMode } from '../GetChatHeaderDomFocusMode/GetChatHeaderDomFocusMode.ts'
import { getChatOverlaysVirtualDom } from '../GetChatOverlaysVirtualDom/GetChatOverlaysVirtualDom.ts'
import { getChatSessionStatus } from '../GetChatSessionStatus/GetChatSessionStatus.ts'
import { getLatestExecutablePlanMessage } from '../GetLatestExecutablePlanMessage/GetLatestExecutablePlanMessage.ts'
import { getMessagesDom } from '../GetMessagesDom/GetMessagesDom.ts'
import { getProjectListDom } from '../GetProjectListDom/GetProjectListDom.ts'

const viewClassName = mergeClassNames(ClassNames.Viewlet, ClassNames.Chat, ClassNames.ChatFocus)

export interface GetChatModeChatFocusVirtualDomOptions {
  readonly addContextButtonEnabled: boolean
  readonly agentMode: AgentMode
  readonly agentModePickerOpen?: boolean
  readonly authEnabled?: boolean
  readonly authErrorMessage?: string
  readonly composerAttachmentPreviewOverlayAttachmentId: string
  readonly composerAttachmentPreviewOverlayError?: boolean
  readonly composerAttachments: readonly ComposerAttachment[]
  readonly composerDropActive?: boolean
  readonly composerDropEnabled?: boolean
  readonly composerFontFamily?: string
  readonly composerFontSize?: number
  readonly composerHeight?: number
  readonly composerLineHeight?: number
  readonly composerValue: string
  readonly gitBranches: readonly GitBranch[]
  readonly gitBranchPickerErrorMessage: string
  readonly gitBranchPickerOpen: boolean
  readonly gitBranchPickerVisible: boolean
  readonly hasSpaceForAgentModePicker: boolean
  readonly hasSpaceForRunModePicker: boolean
  readonly hiddenPrimaryControls?: readonly ComposerPrimaryControl[]
  readonly inProgressMessage: string
  readonly messages?: readonly ChatMessage[]
  readonly messagesAutoScrollEnabled: boolean
  readonly messagesScrollTop?: number
  readonly modelPickerOpen?: boolean
  readonly modelPickerSearchValue?: string
  readonly models: readonly ChatModel[]
  readonly openApiApiKeyInput: string
  readonly openApiApiKeyInputPattern?: string
  readonly openApiApiKeysSettingsUrl?: string
  readonly openApiApiKeyState?: 'idle' | 'saving'
  readonly openRouterApiKeyInput: string
  readonly openRouterApiKeyState?: 'idle' | 'saving'
  readonly parsedMessages?: readonly ParsedMessage[]
  readonly primaryControlsOverflowButtonVisible?: boolean
  readonly projectExpandedIds?: readonly string[]
  readonly projectListScrollTop?: number
  readonly projects?: readonly Project[]
  readonly reasoningEffort: ReasoningEffort
  readonly reasoningEffortPickerOpen?: boolean
  readonly reasoningPickerEnabled: boolean
  readonly runMode: RunMode
  readonly runModePickerOpen?: boolean
  readonly scrollDownButtonEnabled: boolean
  readonly selectChevronEnabled: boolean
  readonly selectedModelId: string
  readonly selectedProjectId?: string
  readonly selectedSessionId: string
  readonly sessions: readonly ChatSession[]
  readonly showModelUsageMultiplier?: boolean
  readonly showRunMode: boolean
  readonly todoListItems: readonly TodoListItem[]
  readonly todoListToolEnabled: boolean
  readonly tokensMax: number
  readonly tokensUsed: number
  readonly usageOverviewEnabled: boolean
  readonly useChatMathWorker?: boolean
  readonly userName?: string
  readonly userState?: AuthUserState
  readonly visibleModels?: readonly ChatModel[]
  readonly visiblePrimaryControls?: readonly ComposerPrimaryControl[]
  readonly voiceDictationEnabled?: boolean
}

const chatFocusMainAreaNode: VirtualDomNode = {
  childCount: 3,
  className: ClassNames.ChatFocusMainArea,
  type: VirtualDomElements.Div,
}

const projectSidebarSashNode: VirtualDomNode = {
  'aria-orientation': 'vertical',
  childCount: 0,
  className: mergeClassNames(ClassNames.Sash, ClassNames.SashVertical),
  onPointerDown: DomEventListenerFunctions.HandlePointerDownProjectSidebarSash,
  role: AriaRoles.Separator,
  type: VirtualDomElements.Div,
}

export const getChatModeChatFocusVirtualDom = ({
  addContextButtonEnabled,
  agentMode,
  agentModePickerOpen = false,
  authEnabled = false,
  authErrorMessage = '',
  composerAttachmentPreviewOverlayAttachmentId,
  composerAttachmentPreviewOverlayError = false,
  composerAttachments,
  composerDropActive = false,
  composerDropEnabled = true,
  composerFontFamily = 'system-ui',
  composerFontSize = 13,
  composerHeight = 28,
  composerLineHeight = 20,
  composerValue,
  gitBranches,
  gitBranchPickerErrorMessage,
  gitBranchPickerOpen,
  gitBranchPickerVisible,
  hasSpaceForAgentModePicker: _hasSpaceForAgentModePicker,
  hasSpaceForRunModePicker: _hasSpaceForRunModePicker,
  hiddenPrimaryControls = [],
  inProgressMessage,
  messages,
  messagesAutoScrollEnabled,
  messagesScrollTop = 0,
  modelPickerOpen = false,
  modelPickerSearchValue = '',
  models,
  openApiApiKeyInput,
  openApiApiKeyInputPattern = '^sk-.+',
  openApiApiKeysSettingsUrl = 'https://platform.openai.com/api-keys',
  openApiApiKeyState = 'idle',
  openRouterApiKeyInput,
  openRouterApiKeyState = 'idle',
  parsedMessages = [],
  primaryControlsOverflowButtonVisible = false,
  projectExpandedIds = [],
  projectListScrollTop = 0,
  projects = [],
  reasoningEffort,
  reasoningEffortPickerOpen = false,
  reasoningPickerEnabled,
  runMode,
  runModePickerOpen = false,
  scrollDownButtonEnabled,
  selectChevronEnabled,
  selectedModelId,
  selectedProjectId = '',
  selectedSessionId,
  sessions,
  showModelUsageMultiplier = true,
  showRunMode,
  todoListItems,
  todoListToolEnabled,
  tokensMax,
  tokensUsed,
  usageOverviewEnabled,
  useChatMathWorker = false,
  userName = '',
  userState = 'loggedOut',
  visibleModels = models,
  visiblePrimaryControls = [],
  voiceDictationEnabled = false,
}: GetChatModeChatFocusVirtualDomOptions): readonly VirtualDomNode[] => {
  const selectedSession = sessions.find((session) => session.id === selectedSessionId)
  const selectedSessionTitle = selectedSession?.title || Strings.chatTitle()
  const selectedProjectName = projects.find((project) => project.id === selectedProjectId)?.name || ''
  const selectedMessages: readonly ChatMessage[] = messages || selectedSession?.messages || []
  const showCreatePullRequestButton = canCreatePullRequest(selectedSession, selectedMessages)
  const isSelectedSessionInProgress = Boolean(selectedSession && getChatSessionStatus(selectedSession, selectedMessages) === 'in-progress')
  const showImplementPlanButton =
    agentMode === 'plan' && !!getLatestExecutablePlanMessage(selectedSession, selectedMessages) && !isSelectedSessionInProgress
  const isDropOverlayVisible = composerDropEnabled && composerDropActive
  const isComposerAttachmentPreviewOverlayVisible = !!composerAttachmentPreviewOverlayAttachmentId
  const isAgentModePickerVisible = agentModePickerOpen
  const isNewModelPickerVisible = modelPickerOpen
  const isRunModePickerVisible = showRunMode && runModePickerOpen
  const hasVisibleOverlays =
    isDropOverlayVisible || isComposerAttachmentPreviewOverlayVisible || isAgentModePickerVisible || isNewModelPickerVisible || isRunModePickerVisible
  const chatRootChildCount = 2 + (hasVisibleOverlays ? 1 : 0)
  return [
    {
      childCount: chatRootChildCount + 1,
      className: viewClassName,
      onDragEnter: DomEventListenerFunctions.HandleDragEnterChatView,
      onDragOver: DomEventListenerFunctions.HandleDragOverChatView,
      onPointerMove: DomEventListenerFunctions.HandlePointerMoveProjectSidebarSash,
      onPointerUp: DomEventListenerFunctions.HandlePointerUpProjectSidebarSash,
      type: VirtualDomElements.Div,
    },
    ...getProjectListDom(projects, sessions, projectExpandedIds, selectedProjectId, selectedSessionId, projectListScrollTop, true),
    projectSidebarSashNode,
    chatFocusMainAreaNode,
    ...getChatHeaderDomFocusMode(selectedSessionTitle, selectedProjectName, authEnabled, userState, userName, authErrorMessage),
    ...getMessagesDom(
      selectedMessages,
      parsedMessages,
      openRouterApiKeyInput,
      openApiApiKeyInput,
      openApiApiKeyState,
      openApiApiKeysSettingsUrl,
      openApiApiKeyInputPattern,
      openRouterApiKeyState,
      messagesScrollTop,
      useChatMathWorker,
      true,
      false,
      inProgressMessage,
    ),
    ...getChatSendAreaDom(
      composerValue,
      composerAttachments,
      agentMode,
      agentModePickerOpen,
      gitBranchPickerVisible,
      gitBranchPickerOpen,
      gitBranchPickerErrorMessage,
      gitBranches,
      selectedSession?.branchName || '',
      visiblePrimaryControls,
      hiddenPrimaryControls,
      primaryControlsOverflowButtonVisible,
      selectChevronEnabled,
      modelPickerOpen,
      models,
      selectedModelId,
      reasoningPickerEnabled,
      reasoningEffort,
      reasoningEffortPickerOpen,
      usageOverviewEnabled,
      tokensUsed,
      tokensMax,
      addContextButtonEnabled,
      showRunMode,
      runMode,
      runModePickerOpen,
      todoListToolEnabled,
      todoListItems,
      showCreatePullRequestButton,
      showImplementPlanButton,
      voiceDictationEnabled,
      isSelectedSessionInProgress,
      scrollDownButtonEnabled,
      messagesAutoScrollEnabled,
    ),
    ...getChatOverlaysVirtualDom({
      agentMode,
      agentModePickerVisible: isAgentModePickerVisible,
      composerAttachmentPreviewOverlayAttachmentId,
      composerAttachmentPreviewOverlayError,
      composerAttachmentPreviewOverlayVisible: isComposerAttachmentPreviewOverlayVisible,
      composerAttachments,
      dropOverlayVisible: isDropOverlayVisible,
      modelPickerSearchValue,
      modelPickerVisible: isNewModelPickerVisible,
      runMode,
      runModePickerVisible: isRunModePickerVisible,
      selectedModelId,
      showModelUsageMultiplier,
      visibleModels,
    }),
  ]
}
