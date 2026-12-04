import { AuthWorker, ChatCoordinatorWorker } from '@lvce-editor/rpc-registry'
import type { BackendAuthState } from '../BackendAuth/BackendAuth.ts'
import type { PrototypeState } from '../PrototypeState/PrototypeState.ts'
import { syncBackendAuth } from '../BackendAuth/BackendAuth.ts'
import { getBasicChatTools } from '../GetBasicChatTools/GetBasicChatTools.ts'
import { setState } from '../ModelState/ModelState.ts'
import { parseToolEnablement } from '../ToolEnablement/ToolEnablement.ts'
import { createNewSession } from './CreateNewSession/CreateNewSession.ts'
import { ensureSubscribed } from './EnsureSubscribed/EnsureSubscribed.ts'
import { getAuthAccessToken, setAuthAccessToken } from './GetAuthAccessToken/GetAuthAccessToken.ts'
import { getBackendUrl } from './GetBackendUrl/GetBackendUrl.ts'
import { getComposerAttachments } from './GetComposerAttachments/GetComposerAttachments.ts'
import { getCoordinatorModelId } from './GetCoordinatorModelId/GetCoordinatorModelId.ts'
import { getNextChatInputHistory } from './GetNextChatInputHistory/GetNextChatInputHistory.ts'
import { useMockApiEnabled } from './UseMockApiEnabled/UseMockApiEnabled.ts'
import { useOwnBackendEnabled } from './UseOwnBackendEnabled/UseOwnBackendEnabled.ts'

// const handleSubmitWithExistingSession

const defaultMaxToolCalls = 100

const getNewSessionTitle = (userText: string): string => {
  return userText.slice(0, 30)
}

const getSubmitAuthState = async (
  state: Readonly<PrototypeState>,
  backendUrl: string,
  shouldSync: boolean,
): Promise<BackendAuthState | undefined> => {
  if (!shouldSync) {
    return undefined
  }
  if (state.useAuthWorker === true) {
    return AuthWorker.invoke('Auth.syncBackendAuth', backendUrl)
  }
  return syncBackendAuth(backendUrl)
}

export const handleRpcSubmit = async (state: Readonly<PrototypeState>, authAccessToken = ''): Promise<void> => {
  const {
    agentMode = 'agent',
    chatInputHistory,
    composerValue,
    openApiApiKey,
    selectedModelId,
    selectedSessionId,
    sessions,
    systemPrompt,
    toolEnablement,
    uid,
    viewMode,
  } = state
  setAuthAccessToken(uid, authAccessToken)
  const effectiveAgentMode = agentMode === 'plan' ? 'plan' : 'agent'
  const effectiveToolEnablement = parseToolEnablement(toolEnablement)
  const userText = composerValue.trim()
  if (!userText) {
    return
  }

  const shouldCreateNewSession = !selectedSessionId || viewMode === 'list'

  // TODO there is a race condition when the user submits another query
  // while the session is being created
  let actualSessionId = selectedSessionId
  const title = getNewSessionTitle(userText)
  if (shouldCreateNewSession) {
    actualSessionId = await createNewSession(title)
  }
  const newSessions = shouldCreateNewSession
    ? [
        ...sessions,
        {
          id: actualSessionId,
          messages: [], // TODO remove this from here
          title,
        },
      ]
    : sessions
  const nextState: PrototypeState = {
    ...state,
    chatInputHistory: getNextChatInputHistory(chatInputHistory, userText),
    chatInputHistoryIndex: -1,
    composerValue: '',
    focus: 'composer',
    focused: true,
    lastSubmittedSessionId: actualSessionId,
    messages: shouldCreateNewSession ? [] : state.messages,
    selectedSessionId: actualSessionId,
    sessions: newSessions,
    viewMode: 'detail',
  }

  setState(uid, nextState)

  await ensureSubscribed(uid, actualSessionId)

  const backendUrl = getBackendUrl(nextState)
  const shouldSyncBackendAuth = !!backendUrl && (useOwnBackendEnabled(nextState) || !!getAuthAccessToken(nextState))
  const authState = await getSubmitAuthState(nextState, backendUrl, shouldSyncBackendAuth)
  if (authState) {
    setAuthAccessToken(uid, authState.authAccessToken)
  }
  const effectiveState = authState
    ? {
        ...nextState,
        authErrorMessage: authState.authErrorMessage,
        userName: authState.userName,
        userState: authState.userState,
        userSubscriptionPlan: authState.userSubscriptionPlan,
        userUsedTokens: authState.userUsedTokens,
      }
    : nextState

  setState(uid, effectiveState)
  const coordinatorModelId = getCoordinatorModelId(state)
  const tools = await getBasicChatTools({ agentMode: effectiveAgentMode, toolEnablement: effectiveToolEnablement })
  if (selectedModelId === 'test' && !useMockApiEnabled(state)) {
    await ChatCoordinatorWorker.invoke('ChatCoordinator.registerMockResponse', {
      text: `Mock AI response: I received "${userText}".`,
    })
  }
  try {
    await ChatCoordinatorWorker.invoke('ChatCoordinator.handleSubmit', {
      attachments: getComposerAttachments(state),
      authAccessToken: getAuthAccessToken(effectiveState),
      backendUrl: getBackendUrl(state),
      id: crypto.randomUUID(),
      maxToolCalls: defaultMaxToolCalls,
      modelId: coordinatorModelId,
      openAiKey: openApiApiKey || '',
      requestId: crypto.randomUUID(),
      role: 'user',
      sessionId: actualSessionId,
      systemPrompt: systemPrompt,
      text: userText,
      tools,
      useOwnBackend: useOwnBackendEnabled(state),
    })
  } catch (error) {
    console.error(error)
  }
}
