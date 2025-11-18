import { ref, watch } from 'vue'

/**
 * Composable để debounce một giá trị
 * @param source - Reactive source cần debounce
 * @param delay - Thời gian delay (ms)
 * @returns Debounced value
 */
export function useDebounce<T>(source: T, delay: number = 300) {
  const debouncedValue = ref(source) as { value: T }

  let timeoutId: ReturnType<typeof setTimeout> | null = null

  watch(
    () => source,
    (newValue) => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }

      timeoutId = setTimeout(() => {
        debouncedValue.value = newValue
        timeoutId = null
      }, delay)
    },
    { immediate: true }
  )

  return debouncedValue
}

