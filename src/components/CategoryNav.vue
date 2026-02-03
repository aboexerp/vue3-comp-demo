<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useProductFilters } from '@/composables/useProductFilters'

const route = useRoute()
const { categories, categoryCounts } = useProductFilters()

const activeCategory = computed(() => {
  if (route.name === 'category' && typeof route.params.category === 'string') {
    return route.params.category
  }
  return 'all'
})

const categoryLinks = computed(() =>
  categories.value.map(category => ({
    key: category,
    label: category === 'all' ? 'All' : category,
    count: categoryCounts.value[category] ?? 0,
    to: category === 'all' ? '/' : `/category/${encodeURIComponent(category)}`,
  })),
)
</script>

<template>
  <nav class="border-t border-slate-200 bg-white">
    <div class="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3">
      <RouterLink
        v-for="item in categoryLinks"
        :key="item.key"
        :to="item.to"
        class="flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium transition"
        :class="activeCategory === item.key
          ? 'border-slate-900 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'"
      >
        <span>{{ item.label }}</span>
        <span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
          {{ item.count }}
        </span>
      </RouterLink>
    </div>
  </nav>
</template>
