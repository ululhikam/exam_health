<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  AlertTriangle,
  Send,
  LayoutGrid,
  X,
  Stethoscope,
} from 'lucide-vue-next'
import { useExamStore } from '../composables/useExamStore.js'
import { OPTION_LETTERS } from '../constants/modules.js'
import VideoPlayer from '../components/common/VideoPlayer.vue'

const {
  state,
  modules,
  getQuestionsForModule,
  setAnswer,
  toggleFlag,
  setCurrentQuestionIndex,
  decrementTimer,
  submitExam,
  clearLastCompletedNotice,
} = useExamStore()

const isLastModule = computed(() => moduleId.value === modules.length)

const moduleId = computed(() => state.activeModuleId)
const currentModule = computed(() =>
  modules.find((m) => m.id === moduleId.value)
)
const questions = computed(() => getQuestionsForModule(moduleId.value))
const session = computed(() => state.examSessions[moduleId.value])

const currentIndex = computed(() => session.value?.currentIndex ?? 0)
const currentQuestion = computed(() => questions.value[currentIndex.value])
const selectedAnswer = computed(
  () => session.value?.answers?.[currentIndex.value]
)
const isFlagged = computed(
  () => Boolean(session.value?.flagged?.[currentIndex.value])
)

const answeredCount = computed(() => {
  if (!session.value?.answers) return 0
  return Object.keys(session.value.answers).length
})

const flaggedCount = computed(() => {
  if (!session.value?.flagged) return 0
  return Object.values(session.value.flagged).filter(Boolean).length
})

const unansweredCount = computed(
  () => questions.value.length - answeredCount.value
)

const answerProgressPercent = computed(() =>
  Math.round((answeredCount.value / questions.value.length) * 100)
)

const formattedTimer = computed(() => {
  const sec = session.value?.remainingSeconds ?? 0
  const mins = Math.floor(sec / 60)
  const rem = sec % 60
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
})

const isTimeLow = computed(() => (session.value?.remainingSeconds ?? 0) <= 300)

const showSubmitModal = ref(false)
const showMobileDrawer = ref(false)
let timerInterval = null

onMounted(() => {
  timerInterval = setInterval(() => {
    if (!moduleId.value) return
    const remaining = decrementTimer(moduleId.value)
    if (remaining <= 0) {
      clearInterval(timerInterval)
      submitExam(moduleId.value)
    }
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})

const optionLetters = OPTION_LETTERS

function selectOption(optIndex) {
  setAnswer(moduleId.value, currentIndex.value, optIndex)
}

function handleToggleFlag() {
  toggleFlag(moduleId.value, currentIndex.value)
}

function goToQuestion(idx) {
  if (idx < 0 || idx >= questions.value.length) return
  setCurrentQuestionIndex(moduleId.value, idx)
  showMobileDrawer.value = false
}

function getNavButtonClass(idx) {
  const isActive = idx === currentIndex.value
  const flagged = Boolean(session.value?.flagged?.[idx])
  const answered = session.value?.answers?.[idx] !== undefined

  let base =
    'h-10 sm:h-9 rounded-lg text-xs font-semibold transition-all flex items-center justify-center cursor-pointer '

  if (flagged) {
    base += 'bg-white border-2 border-sky-500 text-sky-700 hover:bg-sky-50 '
  } else if (answered) {
    base += 'bg-sky-600 text-white hover:bg-sky-700 '
  } else {
    base += 'bg-slate-100 text-slate-600 hover:bg-slate-200 '
  }

  if (isActive) {
    base += 'ring-2 ring-offset-2 ring-sky-600 '
  }

  return base
}

function handleRequestFinish() {
  showMobileDrawer.value = false
  showSubmitModal.value = true
}

function confirmFinishExam() {
  showSubmitModal.value = false
  if (timerInterval) clearInterval(timerInterval)
  submitExam(moduleId.value)
}
</script>

<template>
  <div v-if="session && currentModule" class="min-h-dvh bg-[#F0F7FF] flex flex-col">
    <!-- Sticky Exam Header -->
    <header class="bg-white border-b border-sky-100 sticky top-0 z-20 shadow-xs">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        <!-- Left: Brand Icon & Module Title -->
        <div class="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <img
            src="/images/icons/icon-stethoscope.png"
            alt="MedCert"
            class="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-xs shrink-0"
          />
          <div class="min-w-0">
            <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sky-600 block">
              {{ currentModule.code }} &bull; Modul {{ moduleId }} dari {{ modules.length }}
            </span>
            <h1 class="text-xs sm:text-base font-bold text-slate-900 truncate">
              {{ currentModule.shortTitle }}
            </h1>
          </div>
        </div>

        <!-- Center: Progress Bar (Desktop) -->
        <div class="hidden md:flex flex-col w-64 shrink-0">
          <div class="flex items-center justify-between text-xs font-semibold mb-1">
            <span class="text-slate-500">Progres Jawaban</span>
            <span class="text-sky-700">{{ answeredCount }}/{{ questions.length }} Terjawab</span>
          </div>
          <div class="w-full h-2 bg-sky-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-300"
              :style="{ width: `${answerProgressPercent}%` }"
            ></div>
          </div>
        </div>

        <!-- Right: Countdown Timer & Finish Button -->
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            class="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border text-xs sm:text-sm font-bold tabular-nums"
            :class="
              isTimeLow
                ? 'bg-red-50 border-red-200 text-red-600 animate-pulse'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            "
          >
            <img src="/images/icons/icon-clock.png" alt="" class="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
            <span>{{ formattedTimer }}</span>
          </div>

          <button
            @click="handleRequestFinish"
            class="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:translate-y-0.5 text-white text-xs sm:text-sm font-semibold shadow-md shadow-sky-500/25 transition-all cursor-pointer"
          >
            <Send class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span class="hidden sm:inline">Selesai Ujian</span>
            <span class="sm:hidden">Selesai</span>
          </button>
        </div>
      </div>

      <!-- Mobile Progress Bar -->
      <div class="md:hidden px-4 pb-2">
        <div class="flex items-center justify-between text-[11px] font-semibold mb-1">
          <span class="text-slate-500">Terjawab: {{ answeredCount }}/{{ questions.length }}</span>
          <span class="text-sky-700">{{ answerProgressPercent }}%</span>
        </div>
        <div class="w-full h-1.5 bg-sky-100 rounded-full overflow-hidden">
          <div
            class="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-300"
            :style="{ width: `${answerProgressPercent}%` }"
          ></div>
        </div>
      </div>
    </header>

    <!-- Transition Notice Banner after completing previous module -->
    <div
      v-if="state.lastCompletedNotice"
      class="bg-[#EAF4FF] border-b border-sky-200 px-4 py-2.5"
    >
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-800">
          <CheckCircle2 class="w-4 h-4 text-sky-600 shrink-0" />
          <span>
            <strong>{{ state.lastCompletedNotice.moduleCode }}</strong> selesai (Skor: <strong>{{ state.lastCompletedNotice.score }}</strong>).
            Melanjutkan ke <strong>{{ currentModule.shortTitle }}</strong>.
          </span>
        </div>
        <button
          type="button"
          @click="clearLastCompletedNotice"
          class="p-1 rounded-lg text-sky-700 hover:bg-sky-100 cursor-pointer shrink-0"
          aria-label="Tutup notifikasi"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- 2-Column Exam Body -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-6 pt-3 pb-22 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
      <!-- Left Column (Main Question Area) -->
      <section class="lg:col-span-8 bg-white rounded-xl sm:rounded-2xl border border-slate-200/70 card-3d p-3.5 sm:p-8">
        <!-- Question Header -->
        <div class="flex items-center justify-between gap-2 pb-2.5 sm:pb-3.5 border-b border-slate-100">
          <div class="flex items-center gap-2.5">
            <span class="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-sky-600">
              Soal {{ currentIndex + 1 }} / {{ questions.length }}
            </span>
            <span
              v-if="isFlagged"
              class="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-700"
            >
              &bull; <Flag class="w-3 h-3 text-sky-600" /> Ditandai
            </span>
          </div>
        </div>

        <!-- Question Text & Optional Video -->
        <div class="mt-3 sm:mt-6 space-y-4">
          <VideoPlayer
            v-if="currentQuestion.videoUrl"
            :src="currentQuestion.videoUrl"
          />
          <p class="text-[13.5px] sm:text-lg font-medium text-slate-800 leading-snug sm:leading-relaxed">
            {{ currentQuestion.question }}
          </p>
        </div>

        <!-- Options A - E -->
        <div class="mt-3.5 sm:mt-6 space-y-2 sm:space-y-3">
          <button
            v-for="(option, idx) in currentQuestion.options"
            :key="idx"
            type="button"
            @click="selectOption(idx)"
            class="w-full text-left p-2.5 sm:p-4 rounded-xl border transition-all flex items-start gap-2.5 sm:gap-3.5 cursor-pointer active:scale-[0.99] hover:-translate-y-0.5"
            :class="
              selectedAnswer === idx
                ? 'border-sky-500 bg-sky-50/70 ring-1 ring-sky-500 shadow-md shadow-sky-500/10'
                : 'border-slate-200/90 bg-white hover:border-sky-300 hover:shadow-sm'
            "
          >
            <span
              class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-all"
              :class="
                selectedAnswer === idx
                  ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm shadow-sky-500/30'
                  : 'bg-slate-100 text-slate-600'
              "
            >
              {{ optionLetters[idx] }}
            </span>
            <span
              class="text-[13px] sm:text-base leading-snug sm:leading-relaxed"
              :class="selectedAnswer === idx ? 'text-slate-900 font-semibold' : 'text-slate-700'"
            >
              {{ option }}
            </span>
          </button>
        </div>

        <!-- Desktop Bottom Action Controls -->
        <div class="hidden lg:flex mt-8 pt-5 border-t border-slate-100 items-center justify-between gap-3">
          <button
            type="button"
            :disabled="currentIndex === 0"
            @click="goToQuestion(currentIndex - 1)"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft class="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            @click="handleToggleFlag"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all cursor-pointer"
            :class="
              isFlagged
                ? 'bg-slate-800 border-slate-800 text-white hover:bg-slate-900 shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400 hover:text-sky-600'
            "
          >
            <Flag class="w-4 h-4" />
            <span>{{ isFlagged ? 'Hapus Tanda' : 'Ragu-ragu' }}</span>
          </button>

          <button
            v-if="currentIndex < questions.length - 1"
            type="button"
            @click="goToQuestion(currentIndex + 1)"
            class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:translate-y-0.5 text-white text-sm font-semibold shadow-md shadow-sky-500/25 transition-all cursor-pointer"
          >
            <span>Selanjutnya</span>
            <ChevronRight class="w-4 h-4" />
          </button>
          <button
            v-else
            type="button"
            @click="handleRequestFinish"
            class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-sm font-semibold shadow-md shadow-sky-500/25 cursor-pointer"
          >
            <CheckCircle2 class="w-4 h-4" />
            <span>Selesai Ujian</span>
          </button>
        </div>
      </section>

      <!-- Desktop Right Column (Sidebar Navigation Grid 1 - 50) -->
      <aside class="hidden lg:block lg:col-span-4 bg-white rounded-2xl border border-slate-200/70 card-3d p-5 sticky top-24">
        <!-- 3D Doctor Companion Card -->
        <div class="flex items-center gap-3 p-2.5 mb-4 rounded-xl bg-[#EBF5FF] border border-sky-100">
          <img
            :src="moduleId % 2 === 1 ? '/images/doctor-male.png' : '/images/doctor-female.png'"
            alt="Pendamping Ujian 3D"
            class="w-12 h-12 object-contain drop-shadow-sm shrink-0"
          />
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-900 truncate">{{ currentModule.shortTitle }}</p>
            <p class="text-[11px] text-sky-700 font-medium">Tetap fokus &amp; teliti!</p>
          </div>
        </div>

        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h2>
          <span class="text-xs text-slate-500">{{ answeredCount }}/50</span>
        </div>

        <!-- Legend -->
        <div class="grid grid-cols-3 gap-2 text-[11px] text-slate-600 mb-4 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-sky-600 inline-block"></span>
            <span>Dijawab</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-white border-2 border-sky-500 inline-block"></span>
            <span>Ragu-ragu</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-slate-200 inline-block"></span>
            <span>Kosong</span>
          </div>
        </div>

        <!-- 50 Question Grid -->
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="(q, idx) in questions"
            :key="q.id"
            type="button"
            @click="goToQuestion(idx)"
            :class="getNavButtonClass(idx)"
          >
            {{ idx + 1 }}
          </button>
        </div>

        <button
          type="button"
          @click="handleRequestFinish"
          class="w-full mt-5 py-2.5 px-4 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-sm font-semibold shadow-md shadow-sky-500/20 transition-all cursor-pointer"
        >
          Akhiri &amp; Kumpulkan Ujian
        </button>
      </aside>
    </main>

    <!-- Mobile Sticky Bottom Navigation Bar -->
    <div class="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2.5 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div class="max-w-xl mx-auto grid grid-cols-4 gap-1.5">
        <button
          type="button"
          :disabled="currentIndex === 0"
          @click="goToQuestion(currentIndex - 1)"
          class="flex flex-col items-center justify-center py-1.5 rounded-lg border border-slate-200 text-slate-700 disabled:opacity-40 active:bg-slate-100 cursor-pointer"
        >
          <ChevronLeft class="w-3.5 h-3.5" />
          <span class="text-[10px] font-semibold mt-0.5">Prev</span>
        </button>

        <button
          type="button"
          @click="handleToggleFlag"
          class="flex flex-col items-center justify-center py-1.5 rounded-lg border transition-colors cursor-pointer"
          :class="
            isFlagged
              ? 'bg-slate-800 border-slate-800 text-white'
              : 'bg-white border-slate-200 text-slate-700'
          "
        >
          <Flag class="w-3.5 h-3.5" />
          <span class="text-[10px] font-semibold mt-0.5">Ragu</span>
        </button>

        <button
          type="button"
          @click="showMobileDrawer = true"
          class="flex flex-col items-center justify-center py-1.5 rounded-lg border border-sky-200 bg-sky-50/70 text-slate-800 active:bg-sky-100 cursor-pointer"
        >
          <LayoutGrid class="w-3.5 h-3.5 text-sky-600" />
          <span class="text-[10px] font-semibold mt-0.5">Soal ({{ currentIndex + 1 }})</span>
        </button>

        <button
          v-if="currentIndex < questions.length - 1"
          type="button"
          @click="goToQuestion(currentIndex + 1)"
          class="flex flex-col items-center justify-center py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white active:scale-95 shadow-xs cursor-pointer"
        >
          <ChevronRight class="w-3.5 h-3.5" />
          <span class="text-[10px] font-semibold mt-0.5">Next</span>
        </button>
        <button
          v-else
          type="button"
          @click="handleRequestFinish"
          class="flex flex-col items-center justify-center py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white active:scale-95 cursor-pointer"
        >
          <CheckCircle2 class="w-3.5 h-3.5" />
          <span class="text-[10px] font-semibold mt-0.5">Selesai</span>
        </button>
      </div>
    </div>

    <!-- Mobile Question Grid Bottom Sheet Drawer -->
    <div
      v-if="showMobileDrawer"
      class="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end"
      @click.self="showMobileDrawer = false"
    >
      <div class="bg-white w-full rounded-t-3xl p-5 max-h-[82vh] flex flex-col shadow-2xl">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 class="text-base font-bold text-slate-900">Navigasi 50 Soal</h3>
            <p class="text-xs text-slate-500">{{ answeredCount }} terjawab &bull; {{ flaggedCount }} ragu-ragu</p>
          </div>
          <button
            type="button"
            @click="showMobileDrawer = false"
            class="p-2 rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Legend -->
        <div class="flex items-center justify-around py-3 text-xs text-slate-600 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-sky-600 inline-block"></span>
            <span>Dijawab</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-white border-2 border-sky-500 inline-block"></span>
            <span>Ragu</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-sm bg-slate-200 inline-block"></span>
            <span>Kosong</span>
          </div>
        </div>

        <div class="overflow-y-auto py-4 grid grid-cols-5 gap-2.5">
          <button
            v-for="(q, idx) in questions"
            :key="q.id"
            type="button"
            @click="goToQuestion(idx)"
            :class="getNavButtonClass(idx)"
          >
            {{ idx + 1 }}
          </button>
        </div>

        <button
          type="button"
          @click="handleRequestFinish"
          class="w-full mt-2 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-sky-500/20 cursor-pointer"
        >
          Akhiri &amp; Kumpulkan Ujian
        </button>
      </div>
    </div>

    <!-- Finish Exam Confirmation Modal (MedCare Sky-Blue Style) -->
    <div
      v-if="showSubmitModal"
      class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 card-3d border border-sky-100">
        <div class="flex items-start gap-3">
          <img
            src="/images/icons/icon-clipboard.png"
            alt=""
            class="w-11 h-11 object-contain drop-shadow-sm shrink-0 animate-float"
          />
          <div>
            <h3 class="text-base sm:text-lg font-bold text-slate-900">Konfirmasi Selesai Ujian</h3>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">
              Pastikan Anda telah memeriksa seluruh jawaban sebelum mengumpulkan ujian modul ini.
            </p>
          </div>
        </div>

        <div class="mt-4 bg-[#F0F7FF] rounded-2xl p-4 space-y-2 text-xs sm:text-sm border border-sky-100">
          <div class="flex justify-between">
            <span class="text-slate-600">Soal Terjawab</span>
            <span class="font-bold text-sky-700">{{ answeredCount }} dari 50</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-600">Ditandai Ragu-ragu</span>
            <span class="font-bold text-slate-800">{{ flaggedCount }} soal</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-600">Belum Dijawab</span>
            <span class="font-bold text-slate-900">
              {{ unansweredCount }} soal
            </span>
          </div>
        </div>

        <p
          v-if="unansweredCount > 0"
          class="mt-3 text-xs text-slate-600 bg-sky-50/80 border border-sky-100 rounded-xl p-3 font-medium"
        >
          Perhatian: Masih ada {{ unansweredCount }} soal yang belum dijawab dan akan dihitung salah jika Anda mengakhiri ujian sekarang.
        </p>

        <div class="flex items-center justify-end gap-2.5 mt-6">
          <button
            type="button"
            @click="showSubmitModal = false"
            class="px-4 py-2.5 rounded-full border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Periksa Kembali
          </button>
          <button
            type="button"
            @click="confirmFinishExam"
            class="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-md shadow-sky-500/25 active:translate-y-0.5 transition-all cursor-pointer"
          >
            {{ isLastModule ? 'Kumpulkan & Lihat Ringkasan' : `Lanjut ke Modul ${moduleId + 1}` }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
