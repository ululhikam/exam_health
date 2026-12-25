<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Printer, ArrowLeft } from 'lucide-vue-next'
import { useExamStore } from '../composables/useExamStore.js'
import { formatDateLong } from '../utils/formatters.js'
import AppShell from '../components/layout/AppShell.vue'

const {
  state,
  modules,
  averageScore,
  viewModuleResult,
} = useExamStore()

const CERT_WIDTH = 1120
const CERT_HEIGHT = 792 // 297:210 A4 landscape ratio

const wrapperRef = ref(null)
const scale = ref(1)
let resizeObserver = null

function updateScale() {
  if (!wrapperRef.value) return
  const availableWidth = wrapperRef.value.clientWidth
  scale.value = Math.min(1, availableWidth / CERT_WIDTH)
}

onMounted(() => {
  updateScale()
  resizeObserver = new ResizeObserver(updateScale)
  if (wrapperRef.value) {
    resizeObserver.observe(wrapperRef.value)
  }
  window.addEventListener('resize', updateScale)
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', updateScale)
})

const target = computed(() => state.certificateTarget)
const isFinal = computed(() => target.value.type === 'final')

const targetModule = computed(() => {
  if (isFinal.value) return null
  return modules.find((m) => m.id === target.value.moduleId)
})

const moduleResult = computed(() => {
  if (isFinal.value) return null
  return state.moduleResults[target.value.moduleId]
})

const certificateTitle = computed(() => {
  if (isFinal.value) {
    return 'PROGRAM PELATIHAN & UJI KOMPETENSI TENAGA KESEHATAN (5 MODUL)'
  }
  return (targetModule.value?.title || 'PELATIHAN KOMPETENSI KESEHATAN').toUpperCase()
})

const certificateNumber = computed(() => {
  if (isFinal.value) {
    return state.finalCertificateNumber || 'MEDCERT-FINAL/2026/001'
  }
  return moduleResult.value?.certificateNumber || 'CERT-M/2026/001'
})

const scoreValue = computed(() => {
  if (isFinal.value) return averageScore.value
  return moduleResult.value?.score ?? 0
})

const predicate = computed(() => {
  const s = scoreValue.value
  if (s >= 90) return 'Sangat Memuaskan'
  if (s >= 80) return 'Memuaskan'
  if (s >= 70) return 'Kompeten'
  return 'Partisipasi Pelatihan'
})

const formattedDate = computed(() => {
  const iso = !isFinal.value ? moduleResult.value?.completedAt : null
  return formatDateLong(iso)
})

function handlePrint() {
  window.print()
}

function handleBack() {
  if (!isFinal.value && target.value.moduleId) {
    viewModuleResult(target.value.moduleId)
  } else {
    viewModuleResult(null)
  }
}
</script>

<template>
  <AppShell>
    <div class="flex-1 w-full py-4 sm:py-6 px-3 sm:px-6 lg:px-8 flex flex-col items-center">
      <!-- Top Control Bar (Hidden on Print) -->
      <div class="no-print w-full mb-4 sm:mb-6 flex items-center justify-between gap-2 bg-white rounded-2xl p-2.5 sm:p-3.5 card-3d border border-sky-100">
        <button
          @click="handleBack"
          class="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm cursor-pointer"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <button
          @click="handlePrint"
          class="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:translate-y-0.5 text-white font-semibold text-xs sm:text-sm shadow-md shadow-sky-500/25 transition-all cursor-pointer"
        >
          <Printer class="w-4 h-4" />
          <span>Cetak / Simpan PDF</span>
        </button>
      </div>

      <!-- Auto-Scaled Landscape Certificate Wrapper -->
      <div
        ref="wrapperRef"
        class="print-only-wrapper w-full max-w-[1120px]"
        :style="{ height: `${Math.round(CERT_HEIGHT * scale)}px` }"
      >
        <div
          class="print-only-container bg-white shadow-2xl rounded-lg relative overflow-hidden flex flex-col justify-between origin-top-left"
          :style="{
            width: `${CERT_WIDTH}px`,
            height: `${CERT_HEIGHT}px`,
            transform: `scale(${scale})`,
          }"
        >
          <!-- Soft Radial Ice-Blue Background + Curved Waves (Matching Reference Certificate) -->
          <svg
            viewBox="0 0 1050 742"
            class="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="certGlow" cx="55%" cy="50%" r="60%">
                <stop offset="0%" stop-color="#EAF4FF" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1" />
              </radialGradient>
            </defs>

            <!-- Base Canvas -->
            <rect width="1050" height="742" fill="url(#certGlow)" />

            <!-- Soft Ice-Blue Left Curved Backdrop -->
            <path d="M0 0 H390 C210 140 100 320 115 530 C125 630 190 700 280 742 H0 Z" fill="#E3F0FC" />

            <!-- Sky-Blue Sweeping Wave Top-Left -->
            <path d="M0 0 H355 C235 45 110 135 0 265 Z" fill="#7AB8EB" />
            <!-- Deep Navy-Blue Corner Wave Top-Left -->
            <path d="M0 0 H290 C190 30 90 88 0 185 Z" fill="#0B4F8A" />

            <!-- Sky-Blue Sweeping Wave Bottom-Left -->
            <path d="M0 535 C55 640 175 710 345 742 H0 Z" fill="#7AB8EB" />
            <!-- Deep Navy-Blue Corner Wave Bottom-Left -->
            <path d="M0 605 C45 675 135 720 265 742 H0 Z" fill="#0B4F8A" />
          </svg>

          <!-- Subtle Center Watermark Emblem -->
          <div class="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
            <img
              src="/images/icons/icon-stethoscope.png"
              alt=""
              class="w-[360px] h-[360px] object-contain"
            />
          </div>

          <!-- Certificate Inner Content -->
          <div class="relative z-10 flex flex-col justify-between h-full px-20 py-11 text-center">
            <!-- Top Emblem & Institution -->
            <div class="flex flex-col items-center">
              <div class="flex items-center gap-2.5 mb-2">
                <img src="/images/icons/icon-stethoscope.png" alt="" class="w-11 h-11 object-contain" />
                <img src="/images/icons/icon-hospital.png" alt="" class="w-11 h-11 object-contain" />
              </div>
              <p class="text-sm font-bold text-[#0B4F8A] tracking-wide">
                MedCert Academy Indonesia
              </p>
              <p class="text-xs font-bold uppercase tracking-widest text-slate-700 mt-0.5">
                KOMPETENSI TENAGA KESEHATAN &bull; {{ certificateNumber }}
              </p>
            </div>

            <!-- Main Script Heading + Recipient -->
            <div class="my-auto space-y-4">
              <h1
                class="font-serif-cert italic text-6xl font-bold tracking-tight bg-gradient-to-r from-[#0B4F8A] via-[#2B78B8] to-[#7AB8EB] bg-clip-text text-transparent pb-1"
              >
                Certificate of Completion
              </h1>

              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 pt-1">
                SERTIFIKAT INI DIBERIKAN KEPADA
              </p>

              <div class="max-w-2xl mx-auto">
                <h2 class="text-4xl font-bold uppercase tracking-wide text-slate-900 pb-2">
                  {{ state.participant?.fullName }}
                </h2>
                <div class="w-full h-[1.5px] bg-slate-700"></div>
              </div>

              <p class="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed pt-1">
                atas pencapaian dan kelulusannya dalam menyelesaikan
                <span class="font-bold text-[#0B4F8A]">{{ certificateTitle }}</span>
                <br />
                dari instansi <span class="font-semibold text-slate-800">{{ state.participant?.institution }}</span>
                dengan nilai akhir <span class="font-bold text-slate-900">{{ scoreValue }}/100 ({{ predicate }})</span>
                pada {{ formattedDate }}.
              </p>
            </div>

            <!-- Two Clean Signature Blocks -->
            <div class="grid grid-cols-2 gap-24 max-w-2xl mx-auto w-full pt-4 text-sm">
              <div class="text-center">
                <div class="h-14 flex items-center justify-center">
                  <span class="font-serif-cert italic text-slate-800 text-2xl select-none">
                    Hendra Wijaya
                  </span>
                </div>
                <div class="border-t border-slate-700 pt-1.5">
                  <p class="font-bold text-slate-900 text-xs">dr. Hendra Wijaya, Sp.PD</p>
                  <p class="text-[11px] font-semibold text-slate-600">(KETUA KOMITE UJI KOMPETENSI)</p>
                </div>
              </div>

              <div class="text-center">
                <div class="h-14 flex items-center justify-center">
                  <span class="font-serif-cert italic text-slate-800 text-2xl select-none">
                    Ratna Kusuma
                  </span>
                </div>
                <div class="border-t border-slate-700 pt-1.5">
                  <p class="font-bold text-slate-900 text-xs">Ns. Ratna Kusuma, M.Kep</p>
                  <p class="text-[11px] font-semibold text-slate-600">(DIREKTUR MEDCERT ACADEMY)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppShell>
</template>
