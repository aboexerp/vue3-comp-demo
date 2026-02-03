<script setup lang="ts">
import { computed, watch } from 'vue'
import { useDebouncedRef } from '@/composables/useDebouncedRef'
import { useProductFilters } from '@/composables/useProductFilters'
import type { SortKey } from '@/composables/useProductStore'
import ViewToggle from '@/components/ViewToggle.vue'
import ActiveFilters from '@/components/ActiveFilters.vue'

const {
  filters,
  sort,
  sortOptions,
  categories,
  badges,
  priceBounds,
  setCategory,
  setSort,
  setSearchTerm,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  toggleBadge,
} = useProductFilters()

const { source: searchInput, debounced } = useDebouncedRef(filters.value.search, 250)

watch(debounced, value => setSearchTerm(value))

watch(
  () => filters.value.search,
  value => {
    if (value !== searchInput.value) {
      searchInput.value = value
    }
  },
)

const minPriceValue = computed(() => filters.value.minPrice ?? '')
const maxPriceValue = computed(() => filters.value.maxPrice ?? '')

const updateMinPrice = (value: string) => {
  const parsed = Number.parseFloat(value)
  setPriceRange(Number.isFinite(parsed) ? parsed : null, filters.value.maxPrice)
}

const updateMaxPrice = (value: string) => {
  const parsed = Number.parseFloat(value)
  setPriceRange(filters.value.minPrice, Number.isFinite(parsed) ? parsed : null)
}

const updateSort = (value: string) => {
  setSort(value as SortKey)
}
</script>

<template>
  <section class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="flex flex-1 flex-col gap-2">
        <label class="text-sm font-semibold text-slate-700">Search</label>
        <input
          v-model="searchInput"
          type="search"
          placeholder="Search by product name or description"
          class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 shadow-inner focus:border-slate-400 focus:outline-none"
        />
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-semibold text-slate-700">Sort</label>
          <select
            :value="sort"
            class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-inner focus:border-slate-400 focus:outline-none"
            @change="updateSort(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="option in sortOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
        <ViewToggle />
      </div>
    </div>

    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="rounded-full border px-3 py-1 text-sm font-medium transition"
          :class="filters.category === category
            ? 'border-slate-900 bg-slate-900 text-white'
            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'"
          @click="setCategory(category)"
        >
          {{ category === 'all' ? 'All categories' : category }}
        </button>
      </div>

      <div class="flex flex-wrap gap-3">
        <label class="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-0"
            :checked="filters.inStockOnly"
            @change="setInStockOnly(($event.target as HTMLInputElement).checked)"
          />
          In stock only
        </label>

        <div class="flex items-center gap-2 text-sm text-slate-600">
          <span>Min rating</span>
          <select
            :value="filters.minRating"
            class="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800 focus:border-slate-400 focus:outline-none"
            @change="setMinRating(Number(($event.target as HTMLSelectElement).value))"
          >
            <option :value="0">Any</option>
            <option :value="3.5">3.5+</option>
            <option :value="4">4.0+</option>
            <option :value="4.5">4.5+</option>
          </select>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <span>Price</span>
        <input
          type="number"
          min="0"
          :max="priceBounds.max"
          :value="minPriceValue"
          class="w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm text-slate-800 focus:border-slate-400 focus:outline-none"
          placeholder="Min"
          @input="updateMinPrice(($event.target as HTMLInputElement).value)"
        />
        <span>-</span>
        <input
          type="number"
          min="0"
          :max="priceBounds.max"
          :value="maxPriceValue"
          class="w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm text-slate-800 focus:border-slate-400 focus:outline-none"
          placeholder="Max"
          @input="updateMaxPrice(($event.target as HTMLInputElement).value)"
        />
        <span class="text-xs text-slate-400">
          Range {{ priceBounds.min }} - {{ priceBounds.max }}
        </span>
      </div>

      <div v-if="badges.length" class="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <span>Badges</span>
        <button
          v-for="badge in badges"
          :key="badge"
          type="button"
          class="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide transition"
          :class="filters.badges.includes(badge)
            ? 'border-slate-900 bg-slate-900 text-white'
            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'"
          @click="toggleBadge(badge)"
        >
          {{ badge }}
        </button>
      </div>
    </div>

    <ActiveFilters />
  </section>
</template>
