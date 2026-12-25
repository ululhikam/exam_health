<script setup>
import { reactive, watch } from 'vue'
import { X, Video } from 'lucide-vue-next'
import { OPTION_LETTERS } from '../../constants/modules.js'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  moduleId: {
    type: Number,
    required: true,
  },
  initialData: {
    type: Object,
    default: null,
  },
  isEditing: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'save'])

const form = reactive({
  question: '',
  videoUrl: '',
  options: ['', '', '', '', ''],
  correctAnswer: 0,
  explanation: '',
})

watch(
  () => props.show,
  (open) => {
    if (!open) return
    if (props.initialData) {
      form.question = props.initialData.question || ''
      form.videoUrl = props.initialData.videoUrl || ''
      form.options = [...(props.initialData.options || ['', '', '', '', ''])]
      form.correctAnswer = props.initialData.correctAnswer ?? 0
      form.explanation = props.initialData.explanation || ''
    } else {
      form.question = ''
      form.videoUrl = ''
      form.options = ['', '', '', '', '']
      form.correctAnswer = 0
      form.explanation = ''
    }
  }
)

function handleSubmit() {
  if (!form.question.trim()) return
  if (form.options.some((o) => !o.trim())) return
  emit('save', {
    question: form.question,
    videoUrl: form.videoUrl,
    options: [...form.options],
    correctAnswer: form.correctAnswer,
    explanation: form.explanation,
  })
}
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
  >
    <div class="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-6 card-3d border border-sky-100 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 class="text-base sm:text-lg font-bold text-slate-900">
          {{ isEditing ? 'Edit Soal' : 'Tambah Soal Baru' }} (Modul {{ moduleId }})
        </h3>
        <button
          type="button"
          @click="emit('close')"
          class="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="mt-4 space-y-3.5">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Pertanyaan</label>
          <textarea
            v-model="form.question"
            rows="3"
            required
            placeholder="Tuliskan teks pertanyaan..."
            class="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
          ></textarea>
        </div>

        <!-- Link Video Soal -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            Link Video Soal <span class="text-slate-400 font-normal">(opsional — YouTube, Vimeo, atau URL .mp4)</span>
          </label>
          <div class="relative">
            <Video class="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              v-model="form.videoUrl"
              type="url"
              placeholder="Contoh: https://www.youtube.com/watch?v=..."
              class="w-full pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
            />
          </div>
        </div>

        <div class="space-y-2">
          <label class="block text-xs font-semibold text-slate-700">Pilihan Jawaban (A – E)</label>
          <div
            v-for="(opt, idx) in form.options"
            :key="idx"
            class="flex items-center gap-2"
          >
            <span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
              {{ OPTION_LETTERS[idx] }}
            </span>
            <input
              v-model="form.options[idx]"
              type="text"
              required
              :placeholder="`Pilihan ${OPTION_LETTERS[idx]}`"
              class="w-full px-3 py-1.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Kunci Jawaban</label>
          <select
            v-model="form.correctAnswer"
            class="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-xs sm:text-sm bg-white"
          >
            <option v-for="(letter, idx) in OPTION_LETTERS" :key="letter" :value="idx">
              Pilihan {{ letter }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Pembahasan Klinis</label>
          <textarea
            v-model="form.explanation"
            rows="2"
            placeholder="Penjelasan singkat jawaban benar..."
            class="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-xs sm:text-sm"
          ></textarea>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            @click="emit('close')"
            class="px-4 py-2 rounded-full border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            class="px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs sm:text-sm font-semibold shadow-md shadow-sky-500/20 cursor-pointer"
          >
            Simpan Soal
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
