import { reactive, readonly } from 'vue'
import { products as seedProducts, type Product } from '@/data/products'

export type SortKey = 'trending' | 'price-asc' | 'price-desc' | 'rating' | 'name-asc' | 'name-desc'
export type ViewMode = 'grid' | 'list'

export type FiltersState = {
  category: string
  search: string
  minPrice: number | null
  maxPrice: number | null
  minRating: number
  inStockOnly: boolean
  badges: string[]
}

export type PaginationState = {
  page: number
  pageSize: number
}

export type ProductStoreState = {
  products: Product[]
  filters: FiltersState
  sort: SortKey
  pagination: PaginationState
  viewMode: ViewMode
  compareIds: string[]
  recentlyViewedIds: string[]
}

// A lightweight, module-scoped "mini store" built with the Composition API.
// Because it closes over a single reactive object, every consumer shares state
// without a separate global store library, while exposing readonly views + actions.
const state = reactive<ProductStoreState>({
  products: seedProducts as Product[],
  filters: {
    category: 'all',
    search: '',
    minPrice: null,
    maxPrice: null,
    minRating: 0,
    inStockOnly: false,
    badges: [],
  },
  sort: 'trending',
  pagination: {
    page: 1,
    pageSize: 9,
  },
  viewMode: 'grid',
  compareIds: [],
  recentlyViewedIds: [],
})

const findBySlug = (slug: string) => state.products.find(product => product.slug === slug)
const findById = (id: string) => state.products.find(product => product.id === id)

const resetPage = () => {
  state.pagination.page = 1
}

const setCategory = (category: string) => {
  state.filters.category = category
  resetPage()
}

const setSearchTerm = (value: string) => {
  state.filters.search = value
  resetPage()
}

const setSort = (value: SortKey) => {
  state.sort = value
  resetPage()
}

const setPriceRange = (min: number | null, max: number | null) => {
  let nextMin = min
  let nextMax = max
  if (nextMin !== null && nextMax !== null && nextMin > nextMax) {
    const swap = nextMin
    nextMin = nextMax
    nextMax = swap
  }
  state.filters.minPrice = nextMin
  state.filters.maxPrice = nextMax
  resetPage()
}

const setMinRating = (value: number) => {
  state.filters.minRating = value
  resetPage()
}

const setInStockOnly = (value: boolean) => {
  state.filters.inStockOnly = value
  resetPage()
}

const toggleBadge = (badge: string) => {
  if (state.filters.badges.includes(badge)) {
    state.filters.badges = state.filters.badges.filter(item => item !== badge)
  } else {
    state.filters.badges = [...state.filters.badges, badge]
  }
  resetPage()
}

const clearFilters = () => {
  state.filters.category = 'all'
  state.filters.search = ''
  state.filters.minPrice = null
  state.filters.maxPrice = null
  state.filters.minRating = 0
  state.filters.inStockOnly = false
  state.filters.badges = []
  resetPage()
}

const setPaginationPage = (page: number) => {
  state.pagination.page = page
}

const setPaginationPageSize = (size: number) => {
  state.pagination.pageSize = size
  resetPage()
}

const setViewMode = (mode: ViewMode) => {
  state.viewMode = mode
}

const compareLimit = 3

const toggleCompare = (id: string) => {
  if (state.compareIds.includes(id)) {
    state.compareIds = state.compareIds.filter(item => item !== id)
    return
  }
  if (state.compareIds.length >= compareLimit) {
    state.compareIds = [...state.compareIds.slice(1), id]
  } else {
    state.compareIds = [...state.compareIds, id]
  }
}

const clearCompare = () => {
  state.compareIds = []
}

const recentlyViewedLimit = 5

const trackViewed = (id: string) => {
  const next = state.recentlyViewedIds.filter(item => item !== id)
  next.unshift(id)
  state.recentlyViewedIds = next.slice(0, recentlyViewedLimit)
}

const readonlyState = readonly(state)

export const useProductStore = () => ({
  state: readonlyState,
  findBySlug,
  findById,
  setCategory,
  setSearchTerm,
  setSort,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  toggleBadge,
  clearFilters,
  setPaginationPage,
  setPaginationPageSize,
  setViewMode,
  compareLimit,
  toggleCompare,
  clearCompare,
  recentlyViewedLimit,
  trackViewed,
})
