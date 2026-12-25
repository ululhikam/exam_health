import { reactive, computed, watch } from 'vue'
import { MODULES, EXAM_DURATION_MINUTES, PASSING_SCORE } from '../constants/modules.js'
import { getDefaultModuleQuestions } from '../data/defaultQuestions.js'
import { storageService } from '../services/storageService.js'
import { generateCertificateNumber } from '../utils/formatters.js'

function createDefaultState() {
  return {
    participant: null,
    currentView: 'register', // 'register' | 'exam' | 'result' | 'certificate' | 'admin' | 'admin-inspect'
    activeModuleId: null,
    certificateTarget: {
      type: 'final', // 'final' | 'module'
      moduleId: null,
    },
    examSessions: {},
    moduleResults: {},
    finalCertificateNumber: null,
    lastCompletedNotice: null,
    customQuestions: {},
    participantRecords: [],
    adminActiveTab: 'questions', // 'questions' | 'participants'
    inspectingRecordId: null,
  }
}

function loadPersistedState() {
  const parsed = storageService.load()
  if (!parsed) return createDefaultState()

  const base = createDefaultState()
  let resolvedView = 'register'

  if (parsed.currentView === 'admin' || parsed.currentView === 'admin-inspect') {
    resolvedView = parsed.currentView === 'admin-inspect' && parsed.inspectingRecordId
      ? 'admin-inspect'
      : 'admin'
  } else if (parsed.participant) {
    const completedCount = Object.keys(parsed.moduleResults || {}).length
    if (parsed.currentView === 'certificate' || parsed.currentView === 'result') {
      resolvedView = parsed.currentView
    } else if (completedCount === MODULES.length) {
      resolvedView = 'result'
    } else {
      resolvedView = 'exam'
    }
  }

  return {
    ...base,
    ...parsed,
    currentView: resolvedView,
  }
}

const state = reactive(loadPersistedState())

watch(
  state,
  (newVal) => {
    storageService.save(newVal)
  },
  { deep: true }
)

export function useExamStore() {
  const completedCount = computed(() => Object.keys(state.moduleResults).length)

  const passedCount = computed(
    () => Object.values(state.moduleResults).filter((r) => r.passed).length
  )

  const allModulesCompleted = computed(() => completedCount.value === MODULES.length)

  const averageScore = computed(() => {
    const results = Object.values(state.moduleResults)
    if (results.length === 0) return 0
    const total = results.reduce((sum, r) => sum + r.score, 0)
    return Math.round(total / results.length)
  })

  function getQuestionsForModule(moduleId) {
    if (Array.isArray(state.customQuestions[moduleId]) && state.customQuestions[moduleId].length > 0) {
      return state.customQuestions[moduleId]
    }
    return getDefaultModuleQuestions(moduleId)
  }

  function syncParticipantRecord() {
    if (!state.participant) return
    const recordId = state.participant.registeredAt
    const resultsList = Object.values(state.moduleResults)
    const avg =
      resultsList.length > 0
        ? Math.round(resultsList.reduce((s, r) => s + r.score, 0) / resultsList.length)
        : 0

    const snapshot = {
      id: recordId,
      participant: { ...state.participant },
      moduleResults: JSON.parse(JSON.stringify(state.moduleResults)),
      averageScore: avg,
      updatedAt: new Date().toISOString(),
    }

    const idx = state.participantRecords.findIndex((r) => r.id === recordId)
    if (idx >= 0) {
      state.participantRecords[idx] = snapshot
    } else {
      state.participantRecords.unshift(snapshot)
    }
  }

  function registerParticipant(formData) {
    state.participant = {
      fullName: formData.fullName.trim(),
      idNumber: formData.idNumber.trim(),
      institution: formData.institution.trim(),
      contact: formData.contact.trim(),
      registeredAt: new Date().toISOString(),
    }
    state.lastCompletedNotice = null
    syncParticipantRecord()
    startOrResumeExam(1)
  }

  function startOrResumeExam(moduleId) {
    state.activeModuleId = moduleId
    if (!state.examSessions[moduleId]) {
      state.examSessions[moduleId] = {
        answers: {},
        flagged: {},
        currentIndex: 0,
        remainingSeconds: EXAM_DURATION_MINUTES * 60,
        startedAt: Date.now(),
      }
    }
    state.currentView = 'exam'
  }

  function retakeExam(moduleId) {
    state.activeModuleId = moduleId
    state.examSessions[moduleId] = {
      answers: {},
      flagged: {},
      currentIndex: 0,
      remainingSeconds: EXAM_DURATION_MINUTES * 60,
      startedAt: Date.now(),
    }
    state.currentView = 'exam'
  }

  function setAnswer(moduleId, questionIndex, optionIndex) {
    const session = state.examSessions[moduleId]
    if (!session) return
    session.answers[questionIndex] = optionIndex
  }

  function toggleFlag(moduleId, questionIndex) {
    const session = state.examSessions[moduleId]
    if (!session) return
    session.flagged[questionIndex] = !session.flagged[questionIndex]
  }

  function setCurrentQuestionIndex(moduleId, index) {
    const session = state.examSessions[moduleId]
    if (!session) return
    session.currentIndex = index
  }

  function decrementTimer(moduleId) {
    const session = state.examSessions[moduleId]
    if (!session) return 0
    if (session.remainingSeconds > 0) {
      session.remainingSeconds -= 1
    }
    return session.remainingSeconds
  }

  function submitExam(moduleId) {
    const session = state.examSessions[moduleId]
    if (!session) return

    const questions = getQuestionsForModule(moduleId)
    let correctCount = 0
    let wrongCount = 0
    let unansweredCount = 0

    questions.forEach((q, idx) => {
      const selected = session.answers[idx]
      if (selected === undefined || selected === null) {
        unansweredCount += 1
      } else if (selected === q.correctAnswer) {
        correctCount += 1
      } else {
        wrongCount += 1
      }
    })

    const score = Math.round((correctCount / questions.length) * 100)
    const passed = score >= PASSING_SCORE
    const totalSeconds = EXAM_DURATION_MINUTES * 60
    const durationSeconds = Math.max(1, totalSeconds - session.remainingSeconds)

    const prevCertNumber = state.moduleResults[moduleId]?.certificateNumber
    const certificateNumber =
      prevCertNumber || generateCertificateNumber(`CERT-M${moduleId}`)

    state.moduleResults[moduleId] = {
      moduleId,
      score,
      correctCount,
      wrongCount,
      unansweredCount,
      passed,
      durationSeconds,
      completedAt: new Date().toISOString(),
      certificateNumber,
      answersSnapshot: { ...session.answers },
    }

    delete state.examSessions[moduleId]

    if (Object.keys(state.moduleResults).length === MODULES.length && !state.finalCertificateNumber) {
      state.finalCertificateNumber = generateCertificateNumber('MEDCERT-FINAL')
    }

    syncParticipantRecord()

    const finishedModule = MODULES.find((m) => m.id === moduleId)

    if (moduleId < MODULES.length) {
      state.lastCompletedNotice = {
        moduleCode: finishedModule?.code || `MOD-0${moduleId}`,
        shortTitle: finishedModule?.shortTitle || `Modul ${moduleId}`,
        score,
        passed,
      }
      startOrResumeExam(moduleId + 1)
      return
    }

    state.lastCompletedNotice = null
    state.activeModuleId = null
    state.currentView = 'result'
  }

  function clearLastCompletedNotice() {
    state.lastCompletedNotice = null
  }

  function viewModuleResult(moduleId) {
    state.activeModuleId = moduleId
    state.currentView = 'result'
  }

  function openCertificate(type = 'final', moduleId = null) {
    state.certificateTarget = { type, moduleId }
    if (type === 'final' && !state.finalCertificateNumber) {
      state.finalCertificateNumber = generateCertificateNumber('MEDCERT-FINAL')
    }
    state.currentView = 'certificate'
  }

  // --- Admin Navigation & CRUD ---
  function openAdmin(tab = 'questions') {
    state.adminActiveTab = tab
    state.inspectingRecordId = null
    state.currentView = 'admin'
  }

  function openAdminInspect(recordId) {
    state.inspectingRecordId = recordId
    state.currentView = 'admin-inspect'
  }

  function backToAdminParticipants() {
    state.inspectingRecordId = null
    state.adminActiveTab = 'participants'
    state.currentView = 'admin'
  }

  function saveQuestion(moduleId, questionData, editIndex = null) {
    const list = [...getQuestionsForModule(moduleId)]
    const payload = {
      question: questionData.question.trim(),
      options: questionData.options.map((o) => o.trim()),
      correctAnswer: Number(questionData.correctAnswer),
      explanation: (questionData.explanation || '').trim(),
      videoUrl: (questionData.videoUrl || '').trim(),
    }

    if (editIndex !== null && editIndex >= 0 && editIndex < list.length) {
      list[editIndex] = {
        ...list[editIndex],
        ...payload,
      }
    } else {
      list.push({
        id: `${moduleId}-q-custom-${Date.now()}`,
        number: list.length + 1,
        ...payload,
      })
    }
    state.customQuestions[moduleId] = list
  }

  function deleteQuestion(moduleId, index) {
    const list = [...getQuestionsForModule(moduleId)]
    if (list.length <= 1) return
    list.splice(index, 1)
    state.customQuestions[moduleId] = list.map((q, i) => ({
      ...q,
      number: i + 1,
    }))
  }

  function resetModuleQuestions(moduleId) {
    delete state.customQuestions[moduleId]
  }

  function deleteParticipantRecord(recordId) {
    state.participantRecords = state.participantRecords.filter((r) => r.id !== recordId)
  }

  function resetAllData() {
    const preservedQuestions = state.customQuestions
    const preservedRecords = state.participantRecords
    const fresh = createDefaultState()
    fresh.customQuestions = preservedQuestions
    fresh.participantRecords = preservedRecords
    Object.assign(state, fresh)
  }

  return {
    state,
    modules: MODULES,
    completedCount,
    passedCount,
    allModulesCompleted,
    averageScore,
    registerParticipant,
    startOrResumeExam,
    retakeExam,
    setAnswer,
    toggleFlag,
    setCurrentQuestionIndex,
    decrementTimer,
    submitExam,
    clearLastCompletedNotice,
    viewModuleResult,
    openCertificate,
    openAdmin,
    openAdminInspect,
    backToAdminParticipants,
    getQuestionsForModule,
    saveQuestion,
    deleteQuestion,
    resetModuleQuestions,
    deleteParticipantRecord,
    resetAllData,
  }
}
