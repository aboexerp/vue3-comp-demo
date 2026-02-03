<script setup lang="ts">
import { computed } from 'vue'
import { useProductCompare } from '@/composables/useProductCompare'

const { compareProducts, compareLimit, clearCompare } = useProductCompare()
const hasItems = computed(() => compareProducts.value.length > 0)
</script>

<template>
  <div v-if="hasItems" class="sticky bottom-4 z-10 mx-auto mt-6 w-full max-w-5xl px-4">
    <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-col gap-1">
        <p class="text-sm font-semibold text-slate-900">
          Compare list ({{ compareProducts.length }}/{{ compareLimit }})
        </p>
        <p class="text-xs text-slate-500">
          {{ compareProducts.map(product => product.name).join(' | ') }}
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          @click="clearCompare"
        >
          Clear
        </button>
        <button
          type="button"
          class="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Compare (stub)
        </button>
      </div>
    </div>
  </div>
</template>
