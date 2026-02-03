import { computed } from 'vue'
import { useProductStore, type ViewMode } from '@/composables/useProductStore'

const { state, setViewMode } = useProductStore()

export const useProductViewMode = () => ({
  viewMode: computed(() => state.viewMode as ViewMode),
  setViewMode,
})
