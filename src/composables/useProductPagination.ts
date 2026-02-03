import { computed, watch } from 'vue'
import { useProductStore } from '@/composables/useProductStore'
import { useProductFilters } from '@/composables/useProductFilters'

type PageItem = number | 'ellipsis'

const { state, setPaginationPage, setPaginationPageSize } = useProductStore()
const { sortedProducts } = useProductFilters()

const totalItems = computed(() => sortedProducts.value.length)
const totalPages = computed(() =>
  Math.max(1, Math.ceil(totalItems.value / state.pagination.pageSize)),
)

const pageItems = computed<PageItem[]>(() => {
  const total = totalPages.value
  const current = state.pagination.page
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }
  const items: PageItem[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) items.push('ellipsis')
  for (let page = start; page <= end; page += 1) {
    items.push(page)
  }
  if (end < total - 1) items.push('ellipsis')
  items.push(total)
  return items
})

const paginatedProducts = computed(() => {
  const start = (state.pagination.page - 1) * state.pagination.pageSize
  return sortedProducts.value.slice(start, start + state.pagination.pageSize)
})

const setPage = (page: number) => {
  setPaginationPage(Math.min(Math.max(1, page), totalPages.value))
}

const nextPage = () => setPage(state.pagination.page + 1)
const prevPage = () => setPage(state.pagination.page - 1)

const pageSizeOptions = [6, 9, 12]

const setPageSize = (size: number) => {
  setPaginationPageSize(size)
}

watch(totalPages, value => {
  if (state.pagination.page > value) {
    setPaginationPage(value)
  }
})

export const useProductPagination = () => ({
  page: computed(() => state.pagination.page),
  pageSize: computed(() => state.pagination.pageSize),
  pageSizeOptions,
  totalItems,
  totalPages,
  pageItems,
  paginatedProducts,
  setPage,
  nextPage,
  prevPage,
  setPageSize,
})
