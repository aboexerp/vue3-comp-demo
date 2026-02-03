import { computed } from 'vue'
import { useProductStore } from '@/composables/useProductStore'
import type { Product } from '@/data/products'

const { state, compareLimit, toggleCompare, clearCompare } = useProductStore()

const compareProducts = computed(() =>
  state.compareIds
    .map(id => state.products.find(product => product.id === id))
    .filter(Boolean) as Product[],
)

const isCompared = (id: string) => state.compareIds.includes(id)

export const useProductCompare = () => ({
  compareLimit,
  compareProducts,
  isCompared,
  toggleCompare,
  clearCompare,
})
