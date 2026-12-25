<script setup>
import { FileText, Users, ArrowLeft } from 'lucide-vue-next'
import { useExamStore } from '../../composables/useExamStore.js'

const { state, openAdmin, resetAllData } = useExamStore()

const isQuestionsTab = () =>
  state.currentView === 'admin' && state.adminActiveTab === 'questions'

const isParticipantsTab = () =>
  state.currentView === 'admin-inspect' ||
  (state.currentView === 'admin' && state.adminActiveTab === 'participants')
</script>

<template>
  <div class="min-h-dvh bg-[#F0F7FF] flex">
    <!-- Dedicated Admin Desktop Sidebar -->
    <aside class="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-sky-100 shrink-0 sticky top-0 h-dvh p-5 justify-between">
      <div>
        <div class="flex items-center gap-2.5 pb-5 border-b border-slate-100">
          <img
            src="/images/icons/icon-stethoscope.png"
            alt="MedCert"
            class="w-9 h-9 object-contain drop-shadow-sm"
          />
          <div>
            <span class="font-heading font-bold text-slate-900 text-sm block leading-tight">
              MedCert Admin
            </span>
            <span class="text-[11px] text-sky-600 font-medium">Management Panel</span>
          </div>
        </div>

        <div class="mt-6">
          <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Manajemen
          </p>
          <nav class="space-y-1">
            <button
              type="button"
              @click="openAdmin('questions')"
              class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
              :class="
                isQuestionsTab()
                  ? 'bg-sky-50 text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              "
            >
              <FileText class="w-4 h-4" />
              <span>Kelola Soal</span>
            </button>

            <button
              type="button"
              @click="openAdmin('participants')"
              class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
              :class="
                isParticipantsTab()
                  ? 'bg-sky-50 text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              "
            >
              <span class="flex items-center gap-2.5">
                <Users class="w-4 h-4" />
                <span>Data &amp; Jawaban</span>
              </span>
              <span class="text-[11px] font-bold text-sky-600">{{ state.participantRecords.length }}</span>
            </button>
          </nav>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-100">
        <button
          type="button"
          @click="resetAllData"
          class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-sky-700 hover:bg-sky-50 border border-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft class="w-3.5 h-3.5" />
          <span>Halaman Registrasi</span>
        </button>
      </div>
    </aside>

    <!-- Main Admin Column -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="lg:hidden bg-white border-b border-sky-100 sticky top-0 z-20">
        <div class="px-3 h-12 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <img
              src="/images/icons/icon-stethoscope.png"
              alt="MedCert"
              class="w-7 h-7 object-contain"
            />
            <span class="font-heading font-bold text-slate-900 text-sm">
              MedCert Admin
            </span>
          </div>
          <button
            type="button"
            @click="resetAllData"
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold text-slate-600 border border-slate-200 cursor-pointer"
          >
            <ArrowLeft class="w-3 h-3" />
            <span>Registrasi</span>
          </button>
        </div>

        <div class="px-3 pb-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            @click="openAdmin('questions')"
            class="py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            :class="
              isQuestionsTab()
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600'
            "
          >
            <FileText class="w-3.5 h-3.5" />
            <span>Kelola Soal</span>
          </button>

          <button
            type="button"
            @click="openAdmin('participants')"
            class="py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            :class="
              isParticipantsTab()
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600'
            "
          >
            <Users class="w-3.5 h-3.5" />
            <span>Peserta ({{ state.participantRecords.length }})</span>
          </button>
        </div>
      </header>

      <slot />
    </div>
  </div>
</template>
