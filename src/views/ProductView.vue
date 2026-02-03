<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/composables/useProductStore'
import { useProductCompare } from '@/composables/useProductCompare'
import { useProductRecentlyViewed } from '@/composables/useProductRecentlyViewed'

const route = useRoute()
const router = useRouter()
const { state, findBySlug } = useProductStore()
const { toggleCompare, isCompared } = useProductCompare()
const { trackViewed } = useProductRecentlyViewed()

const product = computed(() => findBySlug(route.params.slug as string))
const related = computed(() =>
  state.products
    .filter(item => item.category === product.value?.category && item.id !== product.value?.id)
    .slice(0, 4),
)

watch(
  product,
  value => {
    if (value) {
      trackViewed(value.id)
    } else {
      router.replace({ name: 'home' })
    }
  },
  { immediate: true },
)
</script>

<template>
  <section v-if="product" class="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
    <div class="grid gap-6 md:grid-cols-2">
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <img :src="product.image" :alt="product.name" class="h-full w-full rounded-xl object-cover" />
      </div>
      <div class="flex flex-col gap-4">
        <div>
          <p class="text-xs uppercase tracking-[0.16em] text-slate-500">{{ product.category }}</p>
          <h1 class="text-3xl font-bold text-slate-900">{{ product.name }}</h1>
        </div>
        <p class="text-lg font-semibold text-slate-900">${{ product.price }}</p>
        <p class="text-slate-700">{{ product.description }}</p>
        <div class="flex gap-3 text-sm text-slate-600">
          <span>Rating {{ product.rating.toFixed(1) }}</span>
          <span>{{ product.stock > 0 ? product.stock + ' in stock' : 'Backorder' }}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="inline-flex w-fit items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Add to cart (stub)
          </button>
          <button
            type="button"
            class="inline-flex w-fit items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
            :class="isCompared(product.id) ? 'border-slate-900 text-slate-900' : ''"
            @click="toggleCompare(product.id)"
          >
            {{ isCompared(product.id) ? 'Compared' : 'Compare' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="related.length" class="flex flex-col gap-3">
      <h2 class="text-xl font-semibold text-slate-900">Related items</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <ProductCard v-for="item in related" :key="item.id" :product="item" />
      </div>
    </div>
  </section>
</template>
