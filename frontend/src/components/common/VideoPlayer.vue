<script setup>
import { computed } from 'vue'
import { parseVideoSource } from '../../utils/formatters.js'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
})

const parsed = computed(() => parseVideoSource(props.src))
</script>

<template>
  <div
    v-if="parsed"
    class="w-full rounded-2xl overflow-hidden border border-sky-100 bg-slate-900 shadow-sm aspect-video"
  >
    <video
      v-if="parsed.type === 'video'"
      :src="parsed.src"
      controls
      playsinline
      class="w-full h-full object-contain bg-black"
    ></video>

    <iframe
      v-else
      :src="parsed.src"
      title="Video Soal Pelatihan"
      class="w-full h-full border-0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
  </div>
</template>
