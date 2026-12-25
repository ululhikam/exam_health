<script setup>
import { computed, ref } from 'vue'
import {
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Search,
  Eye,
  Video,
} from 'lucide-vue-next'
import { useExamStore } from '../../composables/useExamStore.js'
import { OPTION_LETTERS } from '../../constants/modules.js'
import { formatDateTime } from '../../utils/formatters.js'
import AdminShell from '../../components/layout/AdminShell.vue'
import QuestionFormModal from '../../components/admin/QuestionFormModal.vue'

const {
  state,
  modules,
  getQuestionsForModule,
  saveQuestion,
  deleteQuestion,
  resetModuleQuestions,
  deleteParticipantRecord,
  openAdminInspect,
} = useExamStore()

const selectedModuleId = ref(1)
const questionSearch = ref('')
const showQuestionModal = ref(false)
const editingIndex = ref(null)
const editingItem = ref(null)

const moduleQuestions = computed(() => getQuestionsForModule(selectedModuleId.value))

const filteredQuestions = computed(() => {
  const q = questionSearch.value.trim().toLowerCase()
  const mapped = moduleQuestions.value.map((item, idx) => ({ ...item, originalIndex: idx }))
  if (!q) return mapped
  return mapped.filter(
    (item) =>
      item.question.toLowerCase().includes(q) ||
      String(item.number).includes(q)
  )
})

function openAddQuestion() {
  editingIndex.value = null
  editingItem.value = null
  showQuestionModal.value = true
}

function openEditQuestion(item) {
  editingIndex.value = item.originalIndex
  editingItem.value = item
  showQuestionModal.value = true
}

function handleSaveQuestion(formData) {
  saveQuestion(selectedModuleId.value, formData, editingIndex.value)
  showQuestionModal.value = false
}

const participantSearch = ref('')

const filteredParticipants = computed(() => {
  const q = participantSearch.value.trim().toLowerCase()
  const list = state.participantRecords || []
  if (!q) return list
  return list.filter(
    (rec) =>
      rec.participant.fullName.toLowerCase().includes(q) ||
      rec.participant.idNumber.toLowerCase().includes(q) ||
      rec.participant.institution.toLowerCase().includes(q)
  )
})
</script>

<template>
  <AdminShell>
    <div class="flex-1 w-full py-4 sm:py-6 px-3 sm:px-6 lg:px-8">
      <div class="w-full space-y-4 sm:space-y-6">
        <div class="bg-white rounded-2xl border border-sky-100 card-3d overflow-hidden">
          <!-- MedCare Sky-Blue Header -->
          <div class="bg-gradient-to-r from-sky-500 to-blue-600 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center gap-3">
            <img
              src="/images/icons/icon-hospital.png"
              alt=""
              class="w-10 h-10 object-contain drop-shadow-sm shrink-0"
            />
            <div>
              <span class="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-100">
                Admin Dashboard
              </span>
              <h1 class="text-base sm:text-xl font-bold mt-0.5 leading-tight">
                {{ state.adminActiveTab === 'questions' ? 'Kelola Bank Soal' : 'Data & Jawaban Peserta' }}
              </h1>
            </div>
          </div>

          <!-- TAB 1: KELOLA SOAL -->
          <div v-if="state.adminActiveTab === 'questions'" class="p-4 sm:p-6 space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5 sm:gap-2">
                <button
                  v-for="mod in modules"
                  :key="mod.id"
                  type="button"
                  @click="selectedModuleId = mod.id"
                  class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
                  :class="
                    selectedModuleId === mod.id
                      ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm shadow-sky-500/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  "
                >
                  {{ mod.code }}
                </button>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  @click="resetModuleQuestions(selectedModuleId)"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw class="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>

                <button
                  type="button"
                  @click="openAddQuestion"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-xs font-semibold shadow-md shadow-sky-500/20 cursor-pointer"
                >
                  <Plus class="w-3.5 h-3.5" />
                  <span>Tambah Soal</span>
                </button>
              </div>
            </div>

            <div class="relative">
              <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                v-model="questionSearch"
                type="text"
                placeholder="Cari nomor atau teks soal pada modul ini..."
                class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#F8FBFF] focus:bg-white focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
              />
            </div>

            <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl bg-white">
              <div
                v-for="item in filteredQuestions"
                :key="item.id"
                class="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-sky-50/30 transition-colors"
              >
                <div class="min-w-0 space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                      Soal #{{ item.number }}
                    </span>
                    <span class="text-[11px] text-slate-400">
                      &bull; Kunci: <strong class="text-slate-700">{{ OPTION_LETTERS[item.correctAnswer] }}</strong>
                    </span>
                    <span
                      v-if="item.videoUrl"
                      class="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700"
                    >
                      &bull; <Video class="w-3 h-3" /> Video
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                    {{ item.question }}
                  </p>
                </div>

                <div class="flex items-center gap-2 shrink-0 self-end sm:self-start">
                  <button
                    type="button"
                    @click="openEditQuestion(item)"
                    class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:border-sky-400 hover:text-sky-700 text-xs font-semibold cursor-pointer"
                  >
                    <Pencil class="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    @click="deleteQuestion(selectedModuleId, item.originalIndex)"
                    class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 class="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>

              <div v-if="filteredQuestions.length === 0" class="p-8 text-center text-xs sm:text-sm text-slate-400">
                Tidak ada soal yang cocok dengan pencarian.
              </div>
            </div>
          </div>

          <!-- TAB 2: DATA & JAWABAN PESERTA -->
          <div v-else class="p-4 sm:p-6 space-y-4">
            <div class="relative">
              <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                v-model="participantSearch"
                type="text"
                placeholder="Cari nama peserta, NIM/NIP/NIK, atau instansi..."
                class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#F8FBFF] focus:bg-white focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
              />
            </div>

            <div v-if="filteredParticipants.length > 0" class="overflow-x-auto border border-slate-100 rounded-xl">
              <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr class="bg-[#F8FBFF] border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-500">
                    <th class="py-3 px-4 font-bold">Peserta</th>
                    <th class="py-3 px-4 font-bold hidden md:table-cell">NIM / NIP / NIK</th>
                    <th class="py-3 px-4 font-bold hidden sm:table-cell">Instansi</th>
                    <th class="py-3 px-4 font-bold">Progres</th>
                    <th class="py-3 px-4 font-bold">Rata-rata</th>
                    <th class="py-3 px-4 font-bold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr
                    v-for="rec in filteredParticipants"
                    :key="rec.id"
                    class="hover:bg-sky-50/30 transition-colors"
                  >
                    <td class="py-3 px-4">
                      <p class="font-semibold text-slate-900">{{ rec.participant.fullName }}</p>
                      <p class="text-[11px] text-slate-400">{{ rec.participant.contact }} &bull; {{ formatDateTime(rec.updatedAt) }}</p>
                    </td>
                    <td class="py-3 px-4 text-slate-600 hidden md:table-cell">
                      {{ rec.participant.idNumber }}
                    </td>
                    <td class="py-3 px-4 text-slate-600 hidden sm:table-cell">
                      {{ rec.participant.institution }}
                    </td>
                    <td class="py-3 px-4 font-semibold text-slate-700">
                      {{ Object.keys(rec.moduleResults || {}).length }} / {{ modules.length }}
                    </td>
                    <td class="py-3 px-4 font-bold text-sky-700">
                      {{ rec.averageScore }}
                    </td>
                    <td class="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        @click="openAdminInspect(rec.id)"
                        class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-semibold shadow-xs cursor-pointer"
                      >
                        <Eye class="w-3.5 h-3.5" />
                        <span>Cek Jawaban</span>
                      </button>
                      <button
                        type="button"
                        @click="deleteParticipantRecord(rec.id)"
                        class="inline-flex items-center p-1.5 rounded-full border border-slate-200 text-slate-400 hover:text-slate-700 cursor-pointer"
                        title="Hapus Data"
                      >
                        <Trash2 class="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div v-else class="p-10 text-center border border-slate-100 rounded-xl bg-[#F8FBFF]">
              <p class="text-xs sm:text-sm text-slate-500">
                Belum ada data peserta yang tersimpan. Mulai ujian dari halaman registrasi untuk melihat data &amp; jawaban peserta di sini.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reusable Add/Edit Question Modal -->
    <QuestionFormModal
      :show="showQuestionModal"
      :moduleId="selectedModuleId"
      :initialData="editingItem"
      :isEditing="editingIndex !== null"
      @close="showQuestionModal = false"
      @save="handleSaveQuestion"
    />
  </AdminShell>
</template>
