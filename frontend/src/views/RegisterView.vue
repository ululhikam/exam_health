<script setup>
import { reactive, ref } from 'vue'
import {
  Stethoscope,
  User,
  CreditCard,
  Building2,
  Phone,
  ArrowRight,
} from 'lucide-vue-next'
import { useExamStore } from '../composables/useExamStore.js'
import Medical3DPlaceholder from '../components/common/Medical3DPlaceholder.vue'

const { registerParticipant, openAdmin } = useExamStore()

const form = reactive({
  fullName: '',
  idNumber: '',
  institution: '',
  contact: '',
})

const errors = reactive({
  fullName: '',
  idNumber: '',
  institution: '',
  contact: '',
})

const isSubmitting = ref(false)

function handleSubmit() {
  isSubmitting.value = true
  registerParticipant({
    fullName: form.fullName.trim() || 'Peserta Uji Coba',
    idNumber: form.idNumber.trim() || '20260001',
    institution: form.institution.trim() || 'MedCert Healthcare Center',
    contact: form.contact.trim() || '-',
  })
  isSubmitting.value = false
}
</script>

<template>
  <div class="min-h-dvh bg-white flex flex-col relative overflow-hidden">
    <!-- Top Decorative Sky-Blue Backdrop (MedCare Reference Style) -->
    <div class="hidden lg:block absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-sky-400/20 to-blue-500/15 pointer-events-none"></div>

    <!-- Clean Top Navbar -->
    <header class="w-full max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between relative z-10">
      <div class="flex items-center gap-2.5">
        <img
          src="/images/icons/icon-stethoscope.png"
          alt="MedCert"
          class="w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-sm"
        />
        <span class="font-heading font-bold text-slate-900 text-base sm:text-lg tracking-tight">
          MedCert
        </span>
      </div>

      <button
        type="button"
        @click="openAdmin"
        class="px-4 py-1.5 rounded-full border border-slate-200 bg-white hover:border-sky-400 hover:text-sky-700 text-slate-600 text-xs font-semibold shadow-xs transition-all cursor-pointer"
      >
        Admin Dashboard
      </button>
    </header>

    <!-- Main Hero + Registration Card -->
    <main class="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-8 flex items-center relative z-10">
      <div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-10 items-center">
        <!-- Left Column: Transparent 3D Doctor Character Only -->
        <div class="lg:col-span-5 flex items-center justify-center">
          <Medical3DPlaceholder
            assetSrc="/images/doctor-male.png"
            label="Dokter 3D MedCert"
          />
        </div>

        <!-- Right Column: Registration Form Card -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-2xl card-3d border border-sky-100 p-4 sm:p-7">
            <div class="pb-3 mb-4 border-b border-slate-100">
              <h2 class="text-base sm:text-lg font-bold text-slate-900">
                Data Diri Peserta
              </h2>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-3 sm:space-y-4" novalidate>
              <!-- Nama Lengkap -->
              <div>
                <label for="fullName" class="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap &amp; Gelar <span class="text-slate-400 font-normal">(opsional)</span>
                </label>
                <div class="relative">
                  <User class="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="fullName"
                    v-model="form.fullName"
                    type="text"
                    placeholder="Contoh: dr. Siti Rahmawati, M.Kes"
                    class="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-xl border text-[13px] sm:text-sm transition-all focus:outline-none focus:ring-2"
                    :class="
                      errors.fullName
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 bg-sky-50/30 focus:bg-white'
                    "
                  />
                </div>
                <p v-if="errors.fullName" class="mt-1 text-[11px] text-red-600 font-medium">
                  {{ errors.fullName }}
                </p>
              </div>

              <!-- NIM / NIP / NIK -->
              <div>
                <label for="idNumber" class="block text-xs font-semibold text-slate-700 mb-1">
                  NIM / NIP / NIK <span class="text-slate-400 font-normal">(opsional)</span>
                </label>
                <div class="relative">
                  <CreditCard class="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="idNumber"
                    v-model="form.idNumber"
                    type="text"
                    placeholder="Contoh: 199004122020122001"
                    class="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-xl border text-[13px] sm:text-sm transition-all focus:outline-none focus:ring-2"
                    :class="
                      errors.idNumber
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 bg-sky-50/30 focus:bg-white'
                    "
                  />
                </div>
                <p v-if="errors.idNumber" class="mt-1 text-[11px] text-red-600 font-medium">
                  {{ errors.idNumber }}
                </p>
              </div>

              <!-- Asal Instansi -->
              <div>
                <label for="institution" class="block text-xs font-semibold text-slate-700 mb-1">
                  Asal Instansi / Universitas / Faskes <span class="text-slate-400 font-normal">(opsional)</span>
                </label>
                <div class="relative">
                  <Building2 class="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="institution"
                    v-model="form.institution"
                    type="text"
                    placeholder="Contoh: RSUD Dr. Soetomo / Universitas Indonesia"
                    class="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-xl border text-[13px] sm:text-sm transition-all focus:outline-none focus:ring-2"
                    :class="
                      errors.institution
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 bg-sky-50/30 focus:bg-white'
                    "
                  />
                </div>
                <p v-if="errors.institution" class="mt-1 text-[11px] text-red-600 font-medium">
                  {{ errors.institution }}
                </p>
              </div>

              <!-- Nomor WhatsApp / Email -->
              <div>
                <label for="contact" class="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor WhatsApp / Email <span class="text-slate-400 font-normal">(opsional)</span>
                </label>
                <div class="relative">
                  <Phone class="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="contact"
                    v-model="form.contact"
                    type="text"
                    placeholder="Contoh: 081234567890 atau nama@email.com"
                    class="w-full pl-10 pr-3.5 py-2 sm:py-2.5 rounded-xl border text-[13px] sm:text-sm transition-all focus:outline-none focus:ring-2"
                    :class="
                      errors.contact
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50/30'
                        : 'border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 bg-sky-50/30 focus:bg-white'
                    "
                  />
                </div>
                <p v-if="errors.contact" class="mt-1 text-[11px] text-red-600 font-medium">
                  {{ errors.contact }}
                </p>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 active:translate-y-0.5 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-sky-500/30 transition-all cursor-pointer disabled:opacity-60"
              >
                <span>Mulai Pelatihan &amp; Ujian</span>
                <ArrowRight class="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
