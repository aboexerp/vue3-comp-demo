<script setup lang="ts">
import type { Product } from '@/data/products'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductCompare } from '@/composables/useProductCompare'

const props = defineProps<{
  product: Product
  layout?: 'grid' | 'list'
}>()

const router = useRouter()
const { isCompared, toggleCompare } = useProductCompare()

const badgeColor = computed(() => {
  const badge = props.product.badges?.[0]
  switch (badge) {
    case 'bestseller':
      return 'bg-amber-100 text-amber-700'
    case 'new':
      return 'bg-emerald-100 text-emerald-700'
    case 'hot':
      return 'bg-rose-100 text-rose-700'
    case 'creator':
      return 'bg-indigo-100 text-indigo-700'
    default:
      return 'bg-slate-100 text-slate-700'
  }
})

const isList = computed(() => props.layout === 'list')
const compared = computed(() => isCompared(props.product.id))

const goToProduct = () => {
  router.push({ name: 'product', params: { slug: props.product.slug } })
}
</script>

<template>
  <article
    data-cy="product-card"
    class="rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    :class="isList ? 'flex flex-row gap-4 p-4' : 'flex flex-col'"
  >
    <button class="relative" type="button" @click="goToProduct">
      <img
        :src="product.image"
        :alt="product.name"
        class="object-cover"
        :class="isList ? 'h-32 w-32 rounded-xl' : 'h-48 w-full rounded-t-2xl'"
      />
      <span
        v-if="product.badges?.length"
        class="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium"
        :class="badgeColor"
      >
        {{ product.badges[0] }}
      </span>
    </button>

    <div class="flex flex-1 flex-col gap-2" :class="isList ? 'p-0' : 'p-4'">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-500">{{ product.category }}</p>
          <h3 class="text-lg font-semibold text-slate-900">{{ product.name }}</h3>
        </div>
        <p class="text-right text-base font-semibold text-slate-900">${{ product.price }}</p>
      </div>

      <p class="line-clamp-2 text-sm text-slate-600">{{ product.description }}</p>

      <div class="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <span>Rating {{ product.rating.toFixed(1) }}</span>
        <span :class="product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'">
          {{ product.stock > 0 ? 'In stock' : 'Out of stock' }}
        </span>
      </div>

      <div class="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          @click="goToProduct"
        >
          View details
        </button>
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
          :class="compared ? 'border-slate-900 text-slate-900' : ''"
          @click="toggleCompare(product.id)"
        >
          {{ compared ? 'Compared' : 'Compare' }}
        </button>
      </div>
    </div>
  </article>
</template>
