import { computed } from 'vue'
import { useProductStore, type SortKey } from '@/composables/useProductStore'
import type { Product } from '@/data/products'

const {
  state,
  setCategory,
  setSearchTerm,
  setSort,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  toggleBadge,
  clearFilters,
} = useProductStore()

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'trending', label: 'Trending' },
  { value: 'price-asc', label: 'Price Up' },
  { value: 'price-desc', label: 'Price Down' },
  { value: 'rating', label: 'Rating' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'name-desc', label: 'Name Z-A' },
]

const categories = computed(() => {
  const unique = new Set(state.products.map(product => product.category))
  return ['all', ...Array.from(unique).sort()]
})

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { all: state.products.length }
  for (const product of state.products) {
    counts[product.category] = (counts[product.category] ?? 0) + 1
  }
  return counts
})

const badges = computed(() => {
  const unique = new Set<string>()
  for (const product of state.products) {
    product.badges?.forEach(badge => unique.add(badge))
  }
  return Array.from(unique).sort()
})

const priceBounds = computed(() => {
  if (!state.products.length) {
    return { min: 0, max: 0 }
  }
  const prices = state.products.map(product => product.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
})

const activeFilters = computed(() => {
  const items: { key: string; label: string }[] = []
  if (state.filters.category !== 'all') {
    items.push({ key: 'category', label: state.filters.category })
  }
  if (state.filters.search.trim()) {
    items.push({ key: 'search', label: `Search: "${state.filters.search.trim()}"` })
  }
  if (state.filters.minPrice !== null || state.filters.maxPrice !== null) {
    const min = state.filters.minPrice ?? priceBounds.value.min
    const max = state.filters.maxPrice ?? priceBounds.value.max
    items.push({ key: 'price', label: `Price: $${min} - $${max}` })
  }
  if (state.filters.minRating > 0) {
    items.push({ key: 'rating', label: `Rating: ${state.filters.minRating}+` })
  }
  if (state.filters.inStockOnly) {
    items.push({ key: 'stock', label: 'In stock only' })
  }
  if (state.filters.badges.length) {
    items.push({ key: 'badges', label: `Badges: ${state.filters.badges.join(', ')}` })
  }
  return items
})

const filteredProducts = computed(() => {
  const term = state.filters.search.trim().toLowerCase()
  return state.products.filter(product => {
    const matchesCategory = state.filters.category === 'all'
      ? true
      : product.category === state.filters.category
    const matchesTerm = !term
      || product.name.toLowerCase().includes(term)
      || product.description.toLowerCase().includes(term)
    const matchesMinPrice = state.filters.minPrice === null
      ? true
      : product.price >= state.filters.minPrice
    const matchesMaxPrice = state.filters.maxPrice === null
      ? true
      : product.price <= state.filters.maxPrice
    const matchesRating = state.filters.minRating > 0
      ? product.rating >= state.filters.minRating
      : true
    const matchesStock = state.filters.inStockOnly ? product.stock > 0 : true
    const matchesBadges = state.filters.badges.length
      ? state.filters.badges.some(badge => product.badges?.includes(badge))
      : true
    return (
      matchesCategory
      && matchesTerm
      && matchesMinPrice
      && matchesMaxPrice
      && matchesRating
      && matchesStock
      && matchesBadges
    )
  })
})

const sortedProducts = computed(() => {
  return [...filteredProducts.value].sort((a, b) => {
    switch (state.sort) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'name-asc':
        return a.name.localeCompare(b.name)
      case 'name-desc':
        return b.name.localeCompare(a.name)
      default:
        // Trending: prioritize badges + rating + stock
        const score = (product: Product) =>
          (product.badges?.length ?? 0) * 1.2 + product.rating * 2 + product.stock * 0.01
        return score(b) - score(a)
    }
  })
})

export const useProductFilters = () => ({
  filters: computed(() => state.filters),
  sort: computed(() => state.sort),
  sortOptions,
  categories,
  categoryCounts,
  badges,
  priceBounds,
  activeFilters,
  filteredProducts,
  sortedProducts,
  setCategory,
  setSearchTerm,
  setSort,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  toggleBadge,
  clearFilters,
})
