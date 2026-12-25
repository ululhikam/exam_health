<script setup>
import { computed, ref } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'
import { useExamStore } from '../../composables/useExamStore.js'
import { OPTION_LETTERS } from '../../constants/modules.js'
import { formatDateTime, formatDuration } from '../../utils/formatters.js'
import AdminShell from '../../components/layout/AdminShell.vue'

const {
  state,
  modules,
  getQuestionsForModule,
  backToAdminParticipants,
} = useExamStore()

const record = computed(() =>
  (state.participantRecords || []).find((r) => r.id === state.inspectingRecordId)
)

const selectedModuleId = ref(1)
const answerFilter = ref('all') // 'all' | 'correct' | 'wrong'

const currentModuleResult = computed(() =>
  record.value?.moduleResults?.[selectedModuleId.value] || null
)

const inspectedAnswers = computed(() => {
  if (!currentModuleResult.value) return []
  const snapshot = currentModuleResult.value.answersSnapshot || {}
  const qs = getQuestionsForModule(selectedModuleId.value)
  return qs
    .map((q, idx) => {
      const selected = snapshot[idx]
      const isUnanswered = selected === undefined || selected === null
      const isCorrect = !isUnanswered && selected === q.correctAnswer
      return {
        ...q,
        selected,
        isUnanswered,
        isCorrect,
      }
    })
    .filter((item) => {
      if (answerFilter.value === 'correct') return item.isCorrect
      if (answerFilter.value === 'wrong') return !item.isCorrect
      return true
    })
})
</script>

<template>
  <AdminShell>
    <div class="flex-1 w-full py-4 sm:py-6 px-3 sm:px-6 lg:px-8">
      <div class="w-full space-y-4 sm:space-y-6">
        <!-- Back Bar -->
        <div class="flex items-center justify-between gap-3">
          <button
            type="button"
            @click="backToAdminParticipants"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
          >
            <ArrowLeft class="w-4 h-4" />
            <span>Kembali ke Data Peserta</span>
          </button>
        </div>

        <div v-if="record" class="bg-white rounded-2xl border border-sky-100 card-3d overflow-hidden">
          <!-- Header -->
          <div class="bg-gradient-to-r from-sky-500 to-blue-600 px-4 sm:px-6 py-4 sm:py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-100">
                Detail Jawaban Peserta
              </span>
              <h1 class="text-base sm:text-xl font-bold mt-0.5">
                {{ record.participant.fullName }}
              </h1>
              <p class="text-xs text-sky-100 mt-0.5">
                {{ record.participant.idNumber }} &bull; {{ record.participant.institution }} &bull; {{ record.participant.contact }}
              </p>
            </div>

            <div class="text-left sm:text-right shrink-0">
              <span class="text-[11px] text-sky-100 block">Rata-rata Skor</span>
              <span class="text-xl sm:text-2xl font-extrabold">{{ record.averageScore }} / 100</span>
            </div>
          </div>

          <div class="p-4 sm:p-6 space-y-5">
            <!-- Module Selector Tabs -->
            <div class="flex flex-wrap gap-2 pb-4 border-b border-slate-100">
              <button
                v-for="mod in modules"
                :key="mod.id"
                type="button"
                @click="selectedModuleId = mod.id"
                class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
                :class="
                  selectedModuleId === mod.id
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm shadow-sky-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                "
              >
                {{ mod.code }}
                <span v-if="record.moduleResults?.[mod.id]" class="ml-1 opacity-90">
                  ({{ record.moduleResults[mod.id].score }})
                </span>
              </button>
            </div>

            <!-- Module Summary & Answers -->
            <template v-if="currentModuleResult">
              <div class="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                  <span>Skor: <strong class="text-slate-900">{{ currentModuleResult.score }}</strong></span>
                  <span>Benar: <strong class="text-slate-900">{{ currentModuleResult.correctCount }}</strong></span>
                  <span>Salah: <strong class="text-slate-900">{{ currentModuleResult.wrongCount }}</strong></span>
                  <span>Kosong: <strong class="text-slate-900">{{ currentModuleResult.unansweredCount }}</strong></span>
                  <span>Durasi: <strong class="text-slate-900">{{ formatDuration(currentModuleResult.durationSeconds) }}</strong></span>
                  <span>Selesai: <strong class="text-slate-900">{{ formatDateTime(currentModuleResult.completedAt) }}</strong></span>
                </div>

                <!-- Filter Pills -->
                <div class="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    @click="answerFilter = 'all'"
                    class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
                    :class="answerFilter === 'all' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'"
                  >
                    Semua
                  </button>
                  <button
                    type="button"
                    @click="answerFilter = 'wrong'"
                    class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
                    :class="answerFilter === 'wrong' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'"
                  >
                    Salah/Kosong
                  </button>
                  <button
                    type="button"
                    @click="answerFilter = 'correct'"
                    class="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
                    :class="answerFilter === 'correct' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'"
                  >
                    Benar
                  </button>
                </div>
              </div>

              <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl bg-white">
                <div
                  v-for="ans in inspectedAnswers"
                  :key="ans.id"
                  class="p-3.5 sm:p-4 text-xs sm:text-sm"
                >
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="font-bold text-sky-700">Soal #{{ ans.number }}</span>
                    <span
                      class="font-bold text-xs"
                      :class="ans.isCorrect ? 'text-sky-700' : 'text-slate-500'"
                    >
                      {{ ans.isCorrect ? 'Benar' : ans.isUnanswered ? 'Kosong' : 'Salah' }}
                    </span>
                  </div>
                  <p class="text-slate-800 font-medium mb-2">{{ ans.question }}</p>
                  <div class="space-y-0.5 text-xs">
                    <p class="text-slate-600">
                      Jawaban Peserta:
                      <strong class="text-slate-900">
                        {{ ans.isUnanswered ? '-' : `${OPTION_LETTERS[ans.selected]}. ${ans.options[ans.selected]}` }}
                      </strong>
                    </p>
                    <p class="text-sky-700">
                      Kunci Jawaban:
                      <strong>{{ OPTION_LETTERS[ans.correctAnswer] }}. {{ ans.options[ans.correctAnswer] }}</strong>
                    </p>
                  </div>
                </div>
              </div>
            </template>

            <div v-else class="py-12 text-center text-xs sm:text-sm text-slate-400">
              Peserta belum menyelesaikan modul ini.
            </div>
          </div>
        </div>

        <div v-else class="bg-white rounded-2xl border border-sky-100 p-10 text-center text-sm text-slate-500">
          Data peserta tidak ditemukan.
        </div>
      </div>
    </div>
  </AdminShell>
</template>
