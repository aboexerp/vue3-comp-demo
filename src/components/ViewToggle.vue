<script setup lang="ts">
import { useProductViewMode } from '@/composables/useProductViewMode'

const { viewMode, setViewMode } = useProductViewMode()
</script>

<template>
  <div class="flex flex-col gap-2">
    <span class="text-sm font-semibold text-slate-700">View</span>
    <div class="inline-flex overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        class="px-3 py-2 text-sm font-medium transition"
        :class="viewMode === 'grid'
          ? 'bg-slate-900 text-white'
          : 'text-slate-600 hover:bg-slate-100'"
        @click="setViewMode('grid')"
      >
        Grid
      </button>
      <button
        type="button"
        class="px-3 py-2 text-sm font-medium transition"
        :class="viewMode === 'list'
          ? 'bg-slate-900 text-white'
          : 'text-slate-600 hover:bg-slate-100'"
        @click="setViewMode('list')"
      >
        List
      </button>
    </div>
  </div>
</template>
