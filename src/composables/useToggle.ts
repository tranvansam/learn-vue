import { ref } from 'vue'

/**
 * Composable để toggle boolean value
 * @param initialValue - Giá trị ban đầu
 * @returns Object chứa value, toggle, setTrue, setFalse
 */
export function useToggle(initialValue: boolean = false) {
  const value = ref(initialValue)

  const toggle = () => {
    value.value = !value.value
  }

  const setTrue = () => {
    value.value = true
  }

  const setFalse = () => {
    value.value = false
  }

  return {
    value,
    toggle,
    setTrue,
    setFalse
  }
}

