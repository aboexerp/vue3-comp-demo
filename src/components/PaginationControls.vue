<script setup lang="ts">
import { useProductPagination } from '@/composables/useProductPagination'

const {
  page,
  pageSize,
  pageSizeOptions,
  totalItems,
  totalPages,
  pageItems,
  setPage,
  nextPage,
  prevPage,
  setPageSize,
} = useProductPagination()
</script>

<template>
  <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
    <div class="flex items-center gap-2 text-sm text-slate-600">
      <span>{{ totalItems }} results</span>
      <span class="text-slate-300">|</span>
      <span>Page {{ page }} of {{ totalPages }}</span>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <label class="text-sm text-slate-600">Rows</label>
      <select
        :value="pageSize"
        class="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800 focus:border-slate-400 focus:outline-none"
        @change="setPageSize(Number(($event.target as HTMLSelectElement).value))"
      >
        <option v-for="size in pageSizeOptions" :key="size" :value="size">
          {{ size }}
        </option>
      </select>
    </div>

    <div class="flex items-center gap-1">
      <button
        type="button"
        class="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="page <= 1"
        @click="prevPage"
      >
        Prev
      </button>

      <button
        v-for="(item, index) in pageItems"
        :key="item + '-' + index"
        type="button"
        class="rounded-lg px-3 py-2 text-sm font-medium transition"
        :class="item === page
          ? 'bg-slate-900 text-white'
          : item === 'ellipsis'
            ? 'cursor-default text-slate-400'
            : 'border border-slate-200 text-slate-700 hover:bg-slate-50'"
        :disabled="item === 'ellipsis'"
        @click="item === 'ellipsis' ? null : setPage(item as number)"
      >
        {{ item === 'ellipsis' ? '...' : item }}
      </button>

      <button
        type="button"
        class="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="page >= totalPages"
        @click="nextPage"
      >
        Next
      </button>
    </div>
  </div>
</template>
