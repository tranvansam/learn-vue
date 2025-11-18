import { ref, onBeforeUnmount } from 'vue'

/**
 * Composable để fetch data từ API
 * @param url - URL endpoint
 * @param options - Fetch options
 * @returns Object chứa data, loading, error, refetch
 */
export function useFetch<T>(url: string, options?: RequestInit) {
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<Error | null>(null)

  let abortController: AbortController | null = null

  const fetchData = async () => {
    loading.value = true
    error.value = null

    // Hủy request trước đó nếu có
    if (abortController) {
      abortController.abort()
    }

    abortController = new AbortController()

    try {
      const response = await fetch(url, {
        ...options,
        signal: abortController.signal
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      data.value = await response.json()
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        error.value = err
      }
    } finally {
      loading.value = false
      abortController = null
    }
  }

  // Cleanup khi component unmount
  onBeforeUnmount(() => {
    if (abortController) {
      abortController.abort()
    }
  })

  return {
    data,
    loading,
    error,
    refetch: fetchData
  }
}

