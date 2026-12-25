<script setup>
import { computed, ref } from 'vue'
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  Award,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  BookOpenCheck,
} from 'lucide-vue-next'
import { useExamStore } from '../composables/useExamStore.js'
import { PASSING_SCORE, OPTION_LETTERS } from '../constants/modules.js'
import { formatDuration } from '../utils/formatters.js'
import AppShell from '../components/layout/AppShell.vue'
import Medical3DPlaceholder from '../components/common/Medical3DPlaceholder.vue'

const {
  state,
  modules,
  averageScore,
  getQuestionsForModule,
  retakeExam,
  openCertificate,
  viewModuleResult,
  resetAllData,
} = useExamStore()

// Jika activeModuleId === null, tampilkan ringkasan keseluruhan 5 modul
const isFinalSummary = computed(() => state.activeModuleId === null)

const moduleId = computed(() => state.activeModuleId)
const currentModule = computed(() =>
  modules.find((m) => m.id === moduleId.value)
)
const singleResult = computed(() => state.moduleResults[moduleId.value])

// Agregat keseluruhan 5 modul
const overallStats = computed(() => {
  const results = modules.map((m) => state.moduleResults[m.id]).filter(Boolean)
  const correctCount = results.reduce((sum, r) => sum + r.correctCount, 0)
  const wrongCount = results.reduce((sum, r) => sum + r.wrongCount, 0)
  const unansweredCount = results.reduce((sum, r) => sum + r.unansweredCount, 0)
  const durationSeconds = results.reduce((sum, r) => sum + r.durationSeconds, 0)
  const score = averageScore.value
  const passed = score >= PASSING_SCORE
  return {
    score,
    correctCount,
    wrongCount,
    unansweredCount,
    durationSeconds,
    passed,
  }
})

const displayStats = computed(() =>
  isFinalSummary.value ? overallStats.value : singleResult.value
)

const reviewModuleId = ref(moduleId.value || 1)
const showReview = ref(false)
const reviewFilter = ref('all') // 'all' | 'wrong' | 'correct'
const optionLetters = OPTION_LETTERS

const formattedDuration = computed(() =>
  formatDuration(displayStats.value?.durationSeconds ?? 0)
)

const reviewQuestions = computed(() => {
  const targetId = isFinalSummary.value ? reviewModuleId.value : moduleId.value
  return getQuestionsForModule(targetId)
})

const reviewResult = computed(() => {
  const targetId = isFinalSummary.value ? reviewModuleId.value : moduleId.value
  return state.moduleResults[targetId]
})

const reviewItems = computed(() => {
  if (!reviewResult.value) return []
  const snapshot = reviewResult.value.answersSnapshot || {}
  return reviewQuestions.value
    .map((q, idx) => {
      const userAnswer = snapshot[idx]
      const isUnanswered = userAnswer === undefined || userAnswer === null
      const isCorrect = !isUnanswered && userAnswer === q.correctAnswer
      return {
        ...q,
        index: idx,
        userAnswer,
        isUnanswered,
        isCorrect,
      }
    })
    .filter((item) => {
      if (reviewFilter.value === 'wrong') return !item.isCorrect
      if (reviewFilter.value === 'correct') return item.isCorrect
      return true
    })
})

function openReviewForModule(id) {
  reviewModuleId.value = id
  showReview.value = true
}
</script>

<template>
  <AppShell>
    <div v-if="displayStats" class="flex-1 w-full py-4 sm:py-6 px-3 sm:px-6 lg:px-8">
      <div class="w-full space-y-4 sm:space-y-6">
        <!-- Main Result Card (Unified MedCare Hero + 3D Doctor) -->
        <div class="bg-white rounded-2xl border border-sky-100 card-3d overflow-hidden">
          <!-- Calm MedCare Sky-Blue Header -->
          <div class="bg-gradient-to-r from-sky-500 to-blue-600 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img
                src="/images/icons/icon-clipboard.png"
                alt=""
                class="w-10 h-10 object-contain drop-shadow-sm shrink-0"
              />
              <div>
                <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-100">
                  {{
                    isFinalSummary
                      ? 'Ringkasan Akhir Pelatihan'
                      : `${currentModule?.code} — Ringkasan Modul`
                  }}
                </span>
                <h1 class="text-base sm:text-xl font-bold mt-0.5 leading-tight">
                  {{
                    displayStats.passed
                      ? 'Selamat, Anda Lulus Pelatihan!'
                      : 'Evaluasi Selesai'
                  }}
                </h1>
              </div>
            </div>

            <span class="text-xs sm:text-sm font-bold tracking-wide text-sky-100 shrink-0">
              {{ displayStats.passed ? 'LULUS' : 'BELUM LULUS' }}
            </span>
          </div>

          <!-- Body: Left Info + Right 3D Doctor Character -->
          <div class="p-4 sm:p-7 space-y-5 sm:space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
              <div class="md:col-span-7 space-y-3">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                    Hasil Kompetensi
                  </span>
                  <h2 class="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                    {{
                      isFinalSummary
                        ? 'Evaluasi Kompetensi Terpadu Tenaga Kesehatan'
                        : currentModule?.title
                    }}
                  </h2>
                  <p class="text-xs sm:text-sm text-slate-500 mt-1">
                    Peserta: <span class="font-semibold text-slate-700">{{ state.participant?.fullName }}</span>
                    &bull; {{ state.participant?.institution }}
                  </p>
                </div>

                <!-- Highlight Score Pill -->
                <div class="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F0F7FF] border border-sky-100">
                  <div>
                    <span class="text-[11px] font-semibold text-slate-500 block">
                      {{ isFinalSummary ? 'Rata-rata Skor Akhir' : 'Skor Modul' }}
                    </span>
                    <div class="flex items-baseline gap-1">
                      <span
                        class="text-2xl sm:text-3xl font-extrabold text-sky-600"
                      >
                        {{ displayStats.score }}
                      </span>
                      <span class="text-xs text-slate-400 font-semibold">/ 100</span>
                    </div>
                  </div>
                  <div class="h-8 w-px bg-sky-200/80"></div>
                  <div>
                    <span class="text-[11px] font-semibold text-slate-500 block">Total Durasi</span>
                    <span class="text-xs sm:text-sm font-bold text-slate-800">{{ formattedDuration }}</span>
                  </div>
                </div>
              </div>

              <!-- 3D Doctor Character (Transparent PNG, No Card Box) -->
              <div class="md:col-span-5 flex items-center justify-center">
                <Medical3DPlaceholder
                  assetSrc="/images/doctor-female.png"
                  :label="isFinalSummary ? 'Dokter 3D MedCert' : `Modul ${moduleId}`"
                  compact
                />
              </div>
            </div>

            <!-- Clean Inline Summary Bar (Replaces AI-Slop 3 Stat Cards) -->
            <div class="border-t border-b border-slate-100 py-3.5 grid grid-cols-3 divide-x divide-slate-100 text-center">
              <div class="px-2">
                <span class="text-[11px] sm:text-xs text-slate-500 block">Benar</span>
                <span class="text-base sm:text-xl font-bold text-slate-900 mt-0.5 block">
                  {{ displayStats.correctCount }} <span class="text-[11px] font-normal text-slate-400">soal</span>
                </span>
              </div>
              <div class="px-2">
                <span class="text-[11px] sm:text-xs text-slate-500 block">Salah</span>
                <span class="text-base sm:text-xl font-bold text-slate-900 mt-0.5 block">
                  {{ displayStats.wrongCount }} <span class="text-[11px] font-normal text-slate-400">soal</span>
                </span>
              </div>
              <div class="px-2">
                <span class="text-[11px] sm:text-xs text-slate-500 block">Kosong</span>
                <span class="text-base sm:text-xl font-bold text-slate-900 mt-0.5 block">
                  {{ displayStats.unansweredCount }} <span class="text-[11px] font-normal text-slate-400">soal</span>
                </span>
              </div>
            </div>

            <!-- Per-Module Breakdown (Clean Table-like Rows, No Pill Badges) -->
            <div v-if="isFinalSummary" class="pt-2">
              <h3 class="text-xs sm:text-sm font-bold text-slate-900 mb-2.5">
                Rincian Nilai per Modul
              </h3>
              <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl bg-white">
                <div
                  v-for="mod in modules"
                  :key="mod.id"
                  class="flex items-center justify-between gap-3 px-3.5 py-2.5"
                >
                  <div class="min-w-0">
                    <p class="text-xs sm:text-sm font-semibold text-slate-800 truncate">{{ mod.shortTitle }}</p>
                  </div>
                  <div class="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span class="text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
                      {{ state.moduleResults[mod.id]?.score ?? 0 }}
                    </span>
                    <button
                      type="button"
                      @click="openReviewForModule(mod.id)"
                      class="text-xs font-semibold text-sky-600 hover:underline cursor-pointer"
                    >
                      Pembahasan
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons (MedCare Pill Style) -->
            <div class="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  v-if="isFinalSummary"
                  @click="resetAllData"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw class="w-4 h-4" />
                  <span>Peserta Baru</span>
                </button>

                <button
                  v-else
                  @click="retakeExam(moduleId)"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw class="w-4 h-4" />
                  <span>Ulangi Modul</span>
                </button>
              </div>

              <button
                @click="openCertificate(isFinalSummary ? 'final' : 'module', moduleId)"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:translate-y-0.5 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
              >
                <Award class="w-4 h-4" />
                <span>{{ isFinalSummary ? 'Cetak Sertifikat' : 'Cetak Sertifikat Modul Ini' }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Review / Pembahasan Toggle Section -->
        <div class="bg-white rounded-2xl border border-sky-100 card-3d overflow-hidden">
          <button
            @click="showReview = !showReview"
            class="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between text-left hover:bg-sky-50/40 transition-colors cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <img
                src="/images/icons/icon-hospital.png"
                alt=""
                class="w-10 h-10 object-contain drop-shadow-xs shrink-0"
              />
              <div>
                <h3 class="text-sm sm:text-base font-bold text-slate-900">Pembahasan &amp; Review Jawaban</h3>
                <p class="text-[11px] sm:text-xs text-slate-500">
                  Lihat rincian nomor soal yang benar, salah, beserta penjelasan klinis singkat
                </p>
              </div>
            </div>
            <component :is="showReview ? ChevronUp : ChevronDown" class="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <div v-if="showReview && reviewResult" class="border-t border-slate-100 p-4 sm:p-6 space-y-4">
            <!-- Module Selector (for Final Summary) -->
            <div v-if="isFinalSummary" class="flex flex-wrap gap-2 pb-3 border-b border-slate-100">
              <button
                v-for="mod in modules"
                :key="mod.id"
                @click="reviewModuleId = mod.id"
                class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                :class="
                  reviewModuleId === mod.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                "
              >
                {{ mod.code }}
              </button>
            </div>

            <!-- Filter Pills -->
            <div class="flex flex-wrap items-center gap-2">
              <button
                @click="reviewFilter = 'all'"
                class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                :class="reviewFilter === 'all' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              >
                Semua ({{ reviewQuestions.length }})
              </button>
              <button
                @click="reviewFilter = 'wrong'"
                class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                :class="reviewFilter === 'wrong' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              >
                Salah / Kosong ({{ reviewResult.wrongCount + reviewResult.unansweredCount }})
              </button>
              <button
                @click="reviewFilter = 'correct'"
                class="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
                :class="reviewFilter === 'correct' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              >
                Benar ({{ reviewResult.correctCount }})
              </button>
            </div>

            <!-- Review List -->
            <div class="space-y-3">
              <div
                v-for="item in reviewItems"
                :key="item.id"
                class="rounded-xl border border-sky-100 bg-white p-3.5 sm:p-4 text-xs sm:text-sm shadow-xs"
              >
                <div class="flex items-start justify-between gap-3">
                  <span class="font-bold text-slate-800">
                    Soal #{{ item.number }}
                  </span>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                    :class="
                      item.isCorrect
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-slate-100 text-slate-600'
                    "
                  >
                    {{ item.isCorrect ? 'Benar' : item.isUnanswered ? 'Tidak Dijawab' : 'Salah' }}
                  </span>
                </div>

                <p class="text-slate-700 mt-2 font-medium">{{ item.question }}</p>

                <div class="mt-2.5 space-y-1 text-xs">
                  <p v-if="!item.isUnanswered" class="text-slate-600">
                    Jawaban Anda:
                    <span class="font-bold" :class="item.isCorrect ? 'text-sky-700' : 'text-slate-700'">
                      {{ optionLetters[item.userAnswer] }}. {{ item.options[item.userAnswer] }}
                    </span>
                  </p>
                  <p class="text-sky-800">
                    Kunci Jawaban:
                    <span class="font-bold">
                      {{ optionLetters[item.correctAnswer] }}. {{ item.options[item.correctAnswer] }}
                    </span>
                  </p>
                </div>

                <div class="mt-2.5 pt-2 border-t border-slate-200/70 text-xs text-slate-600">
                  <span class="font-semibold text-slate-800">Pembahasan:</span> {{ item.explanation }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppShell>
</template>
