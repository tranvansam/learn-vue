import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * Composable để track vị trí chuột
 * @returns Object chứa x, y coordinates
 */
export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  const updateMouse = (event: MouseEvent) => {
    x.value = event.clientX
    y.value = event.clientY
  }

  onMounted(() => {
    window.addEventListener('mousemove', updateMouse)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('mousemove', updateMouse)
  })

  return {
    x,
    y
  }
}

