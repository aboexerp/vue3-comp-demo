<script setup lang="ts">
import { useProductFilters } from '@/composables/useProductFilters'

const { activeFilters, clearFilters } = useProductFilters()
</script>

<template>
  <div v-if="activeFilters.length" class="flex flex-wrap items-center gap-2 text-xs">
    <span class="text-slate-500">Active filters:</span>
    <span
      v-for="item in activeFilters"
      :key="item.key"
      class="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700"
    >
      {{ item.label }}
    </span>
    <button
      type="button"
      class="rounded-full border border-slate-200 px-3 py-1 font-semibold text-slate-700 transition hover:border-slate-400"
      @click="clearFilters"
    >
      Clear all
    </button>
  </div>
</template>
