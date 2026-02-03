<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FiltersBar from '@/components/FiltersBar.vue'
import PaginationControls from '@/components/PaginationControls.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useProductFilters } from '@/composables/useProductFilters'
import { useProductPagination } from '@/composables/useProductPagination'
import { useProductViewMode } from '@/composables/useProductViewMode'

const route = useRoute()
const router = useRouter()
const { filters, categories, setCategory } = useProductFilters()
const { paginatedProducts, totalItems } = useProductPagination()
const { viewMode } = useProductViewMode()

const gridClass = computed(() =>
  viewMode.value === 'grid'
    ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
    : 'flex flex-col gap-4',
)

const routeCategory = computed(() =>
  typeof route.params.category === 'string' ? route.params.category : 'all',
)

watch(
  routeCategory,
  value => {
    if (categories.value.includes(value)) {
      setCategory(value)
    } else {
      setCategory('all')
    }
  },
  { immediate: true },
)

watch(
  () => filters.value.category,
  value => {
    if (value === routeCategory.value) {
      return
    }
    if (value === 'all') {
      router.replace({ name: 'home' })
    } else {
      router.replace({ name: 'category', params: { category: value } })
    }
  },
)
</script>

<template>
  <section class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
    <header class="flex flex-col gap-2">
      <p class="text-sm uppercase tracking-[0.16em] text-slate-500">Category</p>
      <div class="flex flex-wrap items-baseline gap-3">
        <h1 class="text-3xl font-bold text-slate-900">
          {{ filters.category === 'all' ? 'All products' : filters.category }}
        </h1>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {{ totalItems }} items
        </span>
      </div>
      <p class="text-slate-600">
        The category route updates the shared filter state so every sibling component stays in sync.
      </p>
    </header>

    <FiltersBar />

    <div :class="gridClass">
      <ProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :product="product"
        :layout="viewMode"
      />
    </div>

    <PaginationControls />
  </section>
</template>
