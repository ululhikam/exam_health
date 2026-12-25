<script setup>
import { computed } from 'vue'
import { useExamStore } from './composables/useExamStore.js'
import RegisterView from './views/RegisterView.vue'
import ExamView from './views/ExamView.vue'
import ResultView from './views/ResultView.vue'
import CertificateView from './views/CertificateView.vue'
import AdminView from './views/admin/AdminView.vue'
import AdminParticipantDetailView from './views/admin/AdminParticipantDetailView.vue'

const { state } = useExamStore()

const activeComponent = computed(() => {
  if (state.currentView === 'admin') return AdminView
  if (state.currentView === 'admin-inspect') return AdminParticipantDetailView
  if (!state.participant) return RegisterView
  switch (state.currentView) {
    case 'register':
      return RegisterView
    case 'exam':
      return ExamView
    case 'result':
      return ResultView
    case 'certificate':
      return CertificateView
    default:
      return ExamView
  }
})
</script>

<template>
  <Transition name="page-fade" mode="out-in">
    <component
      :is="activeComponent"
      :key="state.currentView + '-' + (state.activeModuleId || state.inspectingRecordId || 'none')"
    />
  </Transition>
</template>
