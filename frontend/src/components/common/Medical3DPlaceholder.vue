<script setup>
import { ShieldCheck } from 'lucide-vue-next'

defineProps({
  assetSrc: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: 'Aset 3D Medis',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div
    class="relative flex items-center justify-center select-none group"
    :class="compact ? 'h-44 sm:h-56' : 'h-60 sm:h-80 lg:h-[400px]'"
  >
    <slot>
      <img
        v-if="assetSrc"
        :src="assetSrc"
        :alt="label"
        class="animate-float relative z-10 w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(14,165,233,0.18)] transition-transform duration-500 group-hover:scale-[1.03]"
      />

      <div
        v-else
        class="relative z-10 flex flex-col items-center justify-center text-center px-4"
      >
        <div class="animate-float w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-sky-500/15 border border-sky-200 flex items-center justify-center text-sky-700 mb-2">
          <ShieldCheck class="w-8 h-8 sm:w-10 sm:h-10" />
        </div>
        <span class="px-3 py-1 rounded-full bg-white/80 border border-sky-200 text-[10px] sm:text-xs font-semibold text-sky-700 tracking-wide">
          {{ label }}
        </span>
      </div>
    </slot>
  </div>
</template>
