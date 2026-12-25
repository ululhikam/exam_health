<script setup>
import { computed, ref } from 'vue'
import {
  BarChart3,
  Award,
  LogOut,
  Lock,
  ShieldCheck,
} from 'lucide-vue-next'
import { useExamStore } from '../../composables/useExamStore.js'

const {
  state,
  modules,
  completedCount,
  allModulesCompleted,
  viewModuleResult,
  openCertificate,
  openAdmin,
  resetAllData,
} = useExamStore()

const showResetModal = ref(false)

const progressPercent = computed(() =>
  Math.round((completedCount.value / modules.length) * 100)
)

const canViewResult = computed(() => completedCount.value > 0)

function handleTabResult() {
  if (!canViewResult.value) return
  if (allModulesCompleted.value) {
    viewModuleResult(null)
  } else {
    const completedIds = Object.keys(state.moduleResults).map(Number)
    const lastId = completedIds[completedIds.length - 1]
    viewModuleResult(lastId)
  }
}

function handleTabCertificate() {
  if (!allModulesCompleted.value && !state.certificateTarget?.moduleId) return
  if (allModulesCompleted.value) {
    openCertificate('final')
  } else if (state.certificateTarget?.moduleId) {
    openCertificate('module', state.certificateTarget.moduleId)
  }
}

function handleConfirmReset() {
  showResetModal.value = false
  resetAllData()
}
</script>

<template>
  <div class="min-h-dvh bg-[#F0F7FF] flex">
    <!-- Persistent Desktop Sidebar (Hidden on Print) -->
    <aside class="no-print hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-sky-100 shrink-0 sticky top-0 h-dvh p-5 justify-between">
      <div>
        <div class="flex items-center gap-2.5 pb-5 border-b border-slate-100">
          <img
            src="/images/icons/icon-stethoscope.png"
            alt="MedCert"
            class="w-9 h-9 object-contain drop-shadow-sm"
          />
          <div>
            <span class="font-heading font-bold text-slate-900 text-sm block leading-tight">
              MedCert
            </span>
            <span class="text-[11px] text-sky-600 font-medium">Healthcare Portal</span>
          </div>
        </div>

        <div class="mt-6 space-y-6">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
              Hasil &amp; Sertifikat
            </p>
            <nav class="space-y-1">
              <button
                type="button"
                :disabled="!canViewResult"
                @click="handleTabResult"
                class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
                :class="[
                  state.currentView === 'result'
                    ? 'bg-sky-50 text-sky-700 shadow-xs'
                    : canViewResult
                    ? 'text-slate-600 hover:bg-slate-50 cursor-pointer'
                    : 'text-slate-400 cursor-not-allowed',
                ]"
              >
                <span class="flex items-center gap-2.5">
                  <BarChart3 class="w-4 h-4" />
                  <span>Ringkasan Akhir</span>
                </span>
                <Lock v-if="!canViewResult" class="w-3.5 h-3.5 text-slate-300" />
              </button>

              <button
                type="button"
                :disabled="!allModulesCompleted && !state.certificateTarget?.moduleId"
                @click="handleTabCertificate"
                class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
                :class="[
                  state.currentView === 'certificate'
                    ? 'bg-sky-50 text-sky-700 shadow-xs'
                    : allModulesCompleted || state.certificateTarget?.moduleId
                    ? 'text-slate-600 hover:bg-slate-50 cursor-pointer'
                    : 'text-slate-400 cursor-not-allowed',
                ]"
              >
                <span class="flex items-center gap-2.5">
                  <Award class="w-4 h-4" />
                  <span>Sertifikat Akhir</span>
                </span>
                <Lock
                  v-if="!allModulesCompleted && !state.certificateTarget?.moduleId"
                  class="w-3.5 h-3.5 text-slate-300"
                />
              </button>

              <button
                type="button"
                @click="openAdmin('questions')"
                class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <ShieldCheck class="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            </nav>
          </div>

          <!-- Progress Bar -->
          <div class="px-3 pt-2">
            <div class="flex justify-between text-xs mb-1.5">
              <span class="text-slate-500 font-medium">Progres</span>
              <span class="font-bold text-slate-800">{{ completedCount }}/{{ modules.length }}</span>
            </div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-500"
                :style="{ width: `${progressPercent}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-100 space-y-3">
        <div v-if="state.participant" class="px-2">
          <p class="text-xs font-bold text-slate-800 truncate">{{ state.participant?.fullName }}</p>
          <p class="text-[11px] text-slate-400 truncate">{{ state.participant?.institution }}</p>
        </div>
        <button
          @click="state.participant ? (showResetModal = true) : resetAllData()"
          class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-sky-700 hover:bg-sky-50 border border-slate-200 transition-colors cursor-pointer"
        >
          <LogOut class="w-3.5 h-3.5" />
          <span>{{ state.participant ? 'Ganti Peserta' : 'Ke Registrasi' }}</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Column -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="no-print lg:hidden bg-white border-b border-sky-100 sticky top-0 z-20">
        <div class="px-3 h-12 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <img
              src="/images/icons/icon-stethoscope.png"
              alt="MedCert"
              class="w-7 h-7 object-contain drop-shadow-xs"
            />
            <span class="font-heading font-bold text-slate-900 text-sm">
              MedCert
            </span>
          </div>
          <button
            @click="showResetModal = true"
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold text-slate-600 hover:text-sky-700 border border-slate-200 cursor-pointer"
          >
            <LogOut class="w-3 h-3" />
            <span>Ganti</span>
          </button>
        </div>

        <div class="px-3 pb-2 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            :disabled="!canViewResult"
            @click="handleTabResult"
            class="py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all"
            :class="
              state.currentView === 'result'
                ? 'bg-sky-600 text-white shadow-xs'
                : canViewResult
                ? 'bg-slate-100 text-slate-600 cursor-pointer'
                : 'bg-slate-50 text-slate-300 cursor-not-allowed'
            "
          >
            <BarChart3 class="w-3.5 h-3.5" />
            <span>Ringkasan</span>
          </button>

          <button
            type="button"
            :disabled="!allModulesCompleted && !state.certificateTarget?.moduleId"
            @click="handleTabCertificate"
            class="py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all"
            :class="
              state.currentView === 'certificate'
                ? 'bg-sky-600 text-white shadow-xs'
                : allModulesCompleted || state.certificateTarget?.moduleId
                ? 'bg-slate-100 text-slate-600 cursor-pointer'
                : 'bg-slate-50 text-slate-300 cursor-not-allowed'
            "
          >
            <Award class="w-3.5 h-3.5" />
            <span>Sertifikat</span>
          </button>

          <button
            type="button"
            @click="openAdmin('questions')"
            class="py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer bg-slate-100 text-slate-600"
          >
            <ShieldCheck class="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </header>

      <div class="flex-1 flex flex-col">
        <slot />
      </div>
    </div>

    <!-- Reset Confirmation Modal -->
    <div
      v-if="showResetModal"
      class="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-slate-100">
        <h3 class="text-base sm:text-lg font-bold text-slate-900">Ganti Peserta &amp; Reset Progres?</h3>
        <p class="text-xs sm:text-sm text-slate-500 mt-1.5">
          Data peserta aktif saat ini akan di-reset agar peserta baru dapat mendaftar.
        </p>
        <div class="flex items-center justify-end gap-3 mt-5">
          <button
            @click="showResetModal = false"
            class="px-4 py-2 rounded-full border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            @click="handleConfirmReset"
            class="px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-sky-500 to-blue-600 text-white cursor-pointer"
          >
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
