import { ref, watch } from 'vue'
import type { Ref } from 'vue'

export const useDebouncedRef = <T>(initialValue: T, delay = 300) => {
  const source = ref(initialValue) as Ref<T>
  const debounced = ref(initialValue) as Ref<T>

  watch(source, (value, _, onCleanup) => {
    const timer = setTimeout(() => {
      debounced.value = value
    }, delay)
    onCleanup(() => clearTimeout(timer))
  })

  return { source, debounced }
}
