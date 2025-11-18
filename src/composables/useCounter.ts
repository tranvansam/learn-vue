import { ref, computed } from 'vue'

/**
 * Composable để quản lý counter
 * @param initialValue - Giá trị ban đầu
 * @returns Object chứa count, increment, decrement, reset, doubleCount
 */
export function useCounter(initialValue: number = 0) {
  const count = ref(initialValue)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const reset = () => {
    count.value = initialValue
  }

  const doubleCount = computed(() => count.value * 2)

  return {
    count,
    increment,
    decrement,
    reset,
    doubleCount
  }
}

