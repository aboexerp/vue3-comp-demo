import { computed } from 'vue'
import { useProductStore } from '@/composables/useProductStore'
import type { Product } from '@/data/products'

const { state, trackViewed } = useProductStore()

const recentlyViewed = computed(() =>
  state.recentlyViewedIds
    .map(id => state.products.find(product => product.id === id))
    .filter(Boolean) as Product[],
)

export const useProductRecentlyViewed = () => ({
  recentlyViewed,
  trackViewed,
})
