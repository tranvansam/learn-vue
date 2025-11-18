import { ref, watch } from 'vue'

/**
 * Composable để đồng bộ state với localStorage
 * @param key - Key trong localStorage
 * @param defaultValue - Giá trị mặc định
 * @returns Ref được đồng bộ với localStorage
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  // Đọc giá trị từ localStorage hoặc dùng default
  const storedValue = localStorage.getItem(key)
  const initialValue = storedValue ? JSON.parse(storedValue) : defaultValue

  const data = ref<T>(initialValue)

  // Lắng nghe thay đổi và lưu vào localStorage
  watch(
    data,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true }
  )

  return data
}

