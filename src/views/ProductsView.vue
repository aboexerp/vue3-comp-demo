<script setup lang="ts">
import { computed, onMounted } from 'vue'
import FiltersBar from '@/components/FiltersBar.vue'
import PaginationControls from '@/components/PaginationControls.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useProductFilters } from '@/composables/useProductFilters'
import { useProductPagination } from '@/composables/useProductPagination'
import { useProductViewMode } from '@/composables/useProductViewMode'
import { useProductRecentlyViewed } from '@/composables/useProductRecentlyViewed'

const { setCategory } = useProductFilters()
const { paginatedProducts, totalItems } = useProductPagination()
const { viewMode } = useProductViewMode()
const { recentlyViewed } = useProductRecentlyViewed()

const gridClass = computed(() =>
  viewMode.value === 'grid'
    ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
    : 'flex flex-col gap-4',
)

onMounted(() => {
  setCategory('all')
})
</script>

<template>
  <section class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
    <header class="flex flex-col gap-2">
      <p class="text-sm uppercase tracking-[0.16em] text-slate-500">Enterprise demo</p>
      <div class="flex flex-wrap items-baseline gap-3">
        <h1 class="text-3xl font-bold text-slate-900">Discover products</h1>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {{ totalItems }} items
        </span>
      </div>
      <p class="text-slate-600">
        Filters, pagination, compare, and view mode all share state through composables.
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

    <section v-if="recentlyViewed.length" class="flex flex-col gap-4 pt-4">
      <h2 class="text-xl font-semibold text-slate-900">Recently viewed</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard
          v-for="product in recentlyViewed"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </section>
</template>
