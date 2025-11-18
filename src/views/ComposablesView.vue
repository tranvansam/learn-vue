<template>
  <div class="composables-view">
    <h1>🎣 Composables trong Vue.js</h1>
    <p class="description">
      <strong>Composables</strong> là các functions có thể tái sử dụng chứa logic reactive. 
      Đây là cách chính để tái sử dụng logic trong Vue 3 Composition API.
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Composables là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Composables</strong> (hay còn gọi là Composition Functions) là các functions JavaScript 
          sử dụng Composition API của Vue để đóng gói và tái sử dụng logic có state. 
          Tương tự như mixins trong Options API, nhưng mạnh mẽ và linh hoạt hơn.
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>♻️ Reusable</h4>
            <p>Tái sử dụng logic giữa các components</p>
          </div>
          <div class="feature-card">
            <h4>📦 Encapsulated</h4>
            <p>Đóng gói logic và state riêng biệt</p>
          </div>
          <div class="feature-card">
            <h4>🔗 Composable</h4>
            <p>Có thể kết hợp nhiều composables</p>
          </div>
          <div class="feature-card">
            <h4>✅ Type-safe</h4>
            <p>Hỗ trợ TypeScript tốt</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cấu trúc cơ bản -->
    <div class="section">
      <h2>1️⃣ Cấu trúc cơ bản của Composable</h2>
      
      <div class="demo-section">
        <h3>Cấu trúc chuẩn:</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useCounter.ts
import { ref, computed } from 'vue'

/**
 * Composable để quản lý counter
 * @param initialValue - Giá trị ban đầu
 * @returns Object chứa count, increment, decrement, reset
 */
export function useCounter(initialValue: number = 0) {
  // 1. Reactive state
  const count = ref(initialValue)

  // 2. Computed properties
  const doubleCount = computed(() => count.value * 2)

  // 3. Methods
  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const reset = () => {
    count.value = initialValue
  }

  // 4. Return tất cả những gì cần expose
  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset
  }
}</code></pre>
        </div>

        <div class="demo-section">
          <h3>Sử dụng trong component:</h3>
          <div class="code-example" v-pre>
            <pre><code>&lt;script setup lang="ts"&gt;
import { useCounter } from '@/composables/useCounter'

// Sử dụng composable
const { count, increment, decrement, reset, doubleCount } = useCounter(10)

// Có thể dùng nhiều instances
const counter1 = useCounter(0)
const counter2 = useCounter(100)
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Count: {{ count }}&lt;/p&gt;
    &lt;p&gt;Double: {{ doubleCount }}&lt;/p&gt;
    &lt;button @click="increment"&gt;+&lt;/button&gt;
    &lt;button @click="decrement"&gt;-&lt;/button&gt;
    &lt;button @click="reset"&gt;Reset&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Quy ước đặt tên -->
    <div class="section">
      <h2>2️⃣ Quy ước đặt tên</h2>
      
      <div class="demo-section">
        <h3>Quy tắc đặt tên:</h3>
        <div class="naming-rules">
          <div class="rule-item">
            <h4>✅ Đúng:</h4>
            <ul>
              <li>Tên bắt đầu với <code>use</code></li>
              <li>CamelCase</li>
              <li>Mô tả rõ chức năng</li>
            </ul>
            <div class="code-example" v-pre>
              <pre><code>useCounter()
useFetch()
useLocalStorage()
useMouse()
useToggle()
useDebounce()</code></pre>
            </div>
          </div>
          <div class="rule-item">
            <h4>❌ Sai:</h4>
            <ul>
              <li>Không bắt đầu với <code>use</code></li>
              <li>Tên không rõ ràng</li>
              <li>PascalCase (dành cho components)</li>
            </ul>
            <div class="code-example" v-pre>
              <pre><code>// ❌ SAI
counter()
Counter()
getCounter()
fetchData()</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ 1: useCounter -->
    <div class="section">
      <h2>3️⃣ Ví dụ 1: useCounter</h2>
      
      <div class="demo-section">
        <h3>Composable đơn giản - Quản lý counter</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useCounter.ts
import { ref, computed } from 'vue'

export function useCounter(initialValue: number = 0) {
  const count = ref(initialValue)

  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => { count.value = initialValue }
  
  const doubleCount = computed(() => count.value * 2)

  return {
    count,
    increment,
    decrement,
    reset,
    doubleCount
  }
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="counter-demo">
              <h4>Counter Demo</h4>
              <p><strong>Count:</strong> {{ counter.count }}</p>
              <p><strong>Double:</strong> {{ counter.doubleCount }}</p>
              <div class="button-group">
                <button @click="counter.decrement" class="btn btn-danger">-</button>
                <button @click="counter.reset" class="btn btn-secondary">Reset</button>
                <button @click="counter.increment" class="btn btn-success">+</button>
              </div>
            </div>
            <div class="counter-demo">
              <h4>Counter 2 (initial: 100)</h4>
              <p><strong>Count:</strong> {{ counter2.count }}</p>
              <p><strong>Double:</strong> {{ counter2.doubleCount }}</p>
              <div class="button-group">
                <button @click="counter2.decrement" class="btn btn-danger">-</button>
                <button @click="counter2.reset" class="btn btn-secondary">Reset</button>
                <button @click="counter2.increment" class="btn btn-success">+</button>
              </div>
            </div>
          </div>
          <p class="note">💡 Hai counter độc lập, mỗi instance có state riêng!</p>
        </div>
      </div>
    </div>

    <!-- Ví dụ 2: useLocalStorage -->
    <div class="section">
      <h2>4️⃣ Ví dụ 2: useLocalStorage</h2>
      
      <div class="demo-section">
        <h3>Composable với localStorage - Đồng bộ state</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useLocalStorage.ts
import { ref, watch } from 'vue'

export function useLocalStorage&lt;T&gt;(key: string, defaultValue: T) {
  // Đọc từ localStorage
  const storedValue = localStorage.getItem(key)
  const initialValue = storedValue 
    ? JSON.parse(storedValue) 
    : defaultValue

  const data = ref&lt;T&gt;(initialValue)

  // Tự động lưu khi thay đổi
  watch(
    data,
    (newValue) => {
      localStorage.setItem(key, JSON.stringify(newValue))
    },
    { deep: true }
  )

  return data
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="storage-demo">
              <h4>LocalStorage Demo</h4>
              <input 
                v-model="storedName" 
                type="text" 
                placeholder="Nhập tên..."
                class="demo-input"
              />
              <p><strong>Giá trị:</strong> {{ storedName || '(trống)' }}</p>
              <p class="note">💡 Thử refresh trang - giá trị vẫn được lưu!</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ 3: useFetch -->
    <div class="section">
      <h2>5️⃣ Ví dụ 3: useFetch</h2>
      
      <div class="demo-section">
        <h3>Composable với API - Fetch data</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useFetch.ts
import { ref, onBeforeUnmount } from 'vue'

export function useFetch&lt;T&gt;(url: string, options?: RequestInit) {
  const data = ref&lt;T | null&gt;(null)
  const loading = ref(false)
  const error = ref&lt;Error | null&gt;(null)

  let abortController: AbortController | null = null

  const fetchData = async () => {
    loading.value = true
    error.value = null

    // Hủy request trước đó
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

  // Cleanup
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
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="fetch-demo">
              <h4>Fetch Demo</h4>
              <button @click="fetchUser.refetch" class="btn btn-primary" :disabled="fetchUser.loading">
                {{ fetchUser.loading ? 'Đang tải...' : 'Fetch User' }}
              </button>
              <div v-if="fetchUser.loading" class="loading-state">
                <p>Đang tải dữ liệu...</p>
              </div>
              <div v-if="fetchUser.error" class="error-state">
                <p><strong>Lỗi:</strong> {{ errorMessage }}</p>
              </div>
              <div v-if="fetchUser.data" class="success-state">
                <p><strong>Data:</strong></p>
                <pre>{{ JSON.stringify(fetchUser.data, null, 2) }}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ 4: useToggle -->
    <div class="section">
      <h2>6️⃣ Ví dụ 4: useToggle</h2>
      
      <div class="demo-section">
        <h3>Composable đơn giản - Toggle boolean</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useToggle.ts
import { ref } from 'vue'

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
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="toggle-demo">
              <h4>Toggle Demo</h4>
              <p><strong>Value:</strong> {{ toggleDemo.value ? 'ON' : 'OFF' }}</p>
              <div class="button-group">
                <button @click="toggleDemo.toggle" class="btn btn-primary">Toggle</button>
                <button @click="toggleDemo.setTrue" class="btn btn-success">Set True</button>
                <button @click="toggleDemo.setFalse" class="btn btn-danger">Set False</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ 5: useMouse -->
    <div class="section">
      <h2>7️⃣ Ví dụ 5: useMouse</h2>
      
      <div class="demo-section">
        <h3>Composable với lifecycle - Track mouse position</h3>
        <div class="code-example" v-pre>
          <pre><code>// composables/useMouse.ts
import { ref, onMounted, onBeforeUnmount } from 'vue'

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
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="mouse-demo">
              <h4>Mouse Position Demo</h4>
              <p><strong>X:</strong> {{ mouse.x }}</p>
              <p><strong>Y:</strong> {{ mouse.y }}</p>
              <p class="note">💡 Di chuyển chuột để xem tọa độ thay đổi!</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Kết hợp Composables -->
    <div class="section">
      <h2>8️⃣ Kết hợp nhiều Composables</h2>
      
      <div class="demo-section">
        <h3>Composables có thể kết hợp với nhau</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
import { useCounter } from '@/composables/useCounter'
import { useToggle } from '@/composables/useToggle'
import { useLocalStorage } from '@/composables/useLocalStorage'

// Kết hợp nhiều composables
const counter = useCounter(0)
const toggle = useToggle(false)
const savedData = useLocalStorage('my-data', { name: '', count: 0 })

// Logic phức tạp hơn
const handleSave = () => {
  savedData.value = {
    name: 'User',
    count: counter.count.value
  }
  toggle.setTrue()
}
&lt;/script&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="combined-demo">
              <h4>Kết hợp Composables</h4>
              <p><strong>Counter:</strong> {{ combinedCounter.count }}</p>
              <p><strong>Toggle:</strong> {{ combinedToggle.value ? 'ON' : 'OFF' }}</p>
              <p><strong>Saved Count:</strong> {{ savedCount || 'Chưa lưu' }}</p>
              <div class="button-group">
                <button @click="combinedCounter.increment" class="btn btn-success">+</button>
                <button @click="combinedCounter.decrement" class="btn btn-danger">-</button>
                <button @click="combinedToggle.toggle" class="btn btn-primary">Toggle</button>
                <button @click="saveCombined" class="btn btn-secondary">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section best-practices">
      <h2>💡 Best Practices</h2>
      
      <div class="practices-list">
        <div class="practice-item">
          <h4>✅ Nên làm:</h4>
          <ul>
            <li>Đặt tên bắt đầu với <code>use</code></li>
            <li>Return object với tên rõ ràng</li>
            <li>Cleanup trong onBeforeUnmount/onUnmounted</li>
            <li>Document với JSDoc comments</li>
            <li>Type-safe với TypeScript</li>
            <li>Một composable = một chức năng</li>
            <li>Đặt trong thư mục <code>composables/</code></li>
            <li>Test composables độc lập</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Side effects trong composable (trừ cleanup)</li>
            <li>Mutate props trực tiếp</li>
            <li>Composable quá phức tạp (nên tách nhỏ)</li>
            <li>Return quá nhiều values (nên group lại)</li>
            <li>Quên cleanup event listeners, timers</li>
            <li>Hardcode values (nên dùng parameters)</li>
            <li>Circular dependencies giữa composables</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- So sánh với Mixins -->
    <div class="section">
      <h2>9️⃣ So sánh: Composables vs Mixins</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Composables</th>
              <th>Mixins (Options API)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Namespace conflicts</strong></td>
              <td>✅ Không có (destructuring)</td>
              <td>❌ Có thể xung đột</td>
            </tr>
            <tr>
              <td><strong>Type safety</strong></td>
              <td>✅ Tốt với TypeScript</td>
              <td>⚠️ Hạn chế</td>
            </tr>
            <tr>
              <td><strong>Tree-shaking</strong></td>
              <td>✅ Tốt</td>
              <td>⚠️ Kém hơn</td>
            </tr>
            <tr>
              <td><strong>Multiple instances</strong></td>
              <td>✅ Dễ dàng</td>
              <td>❌ Khó khăn</td>
            </tr>
            <tr>
              <td><strong>Debugging</strong></td>
              <td>✅ Dễ debug</td>
              <td>⚠️ Khó hơn</td>
            </tr>
            <tr>
              <td><strong>Composition</strong></td>
              <td>✅ Linh hoạt</td>
              <td>⚠️ Hạn chế</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Các Composables phổ biến -->
    <div class="section">
      <h2>🔟 Các Composables phổ biến</h2>
      
      <div class="composables-grid">
        <div class="composable-card">
          <h4>useCounter</h4>
          <p>Quản lý counter với increment/decrement</p>
          <code>useCounter(initialValue)</code>
        </div>
        <div class="composable-card">
          <h4>useToggle</h4>
          <p>Toggle boolean value</p>
          <code>useToggle(initialValue)</code>
        </div>
        <div class="composable-card">
          <h4>useLocalStorage</h4>
          <p>Đồng bộ state với localStorage</p>
          <code>useLocalStorage(key, defaultValue)</code>
        </div>
        <div class="composable-card">
          <h4>useFetch</h4>
          <p>Fetch data từ API với loading/error</p>
          <code>useFetch&lt;T&gt;(url, options)</code>
        </div>
        <div class="composable-card">
          <h4>useMouse</h4>
          <p>Track vị trí chuột</p>
          <code>useMouse()</code>
        </div>
        <div class="composable-card">
          <h4>useDebounce</h4>
          <p>Debounce một giá trị</p>
          <code>useDebounce(source, delay)</code>
        </div>
        <div class="composable-card">
          <h4>useWindowSize</h4>
          <p>Track kích thước cửa sổ</p>
          <code>useWindowSize()</code>
        </div>
        <div class="composable-card">
          <h4>useClipboard</h4>
          <p>Copy text vào clipboard</p>
          <code>useClipboard()</code>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>Composables là gì?</h3>
          <p>Functions tái sử dụng chứa reactive logic</p>
          <code>export function useXxx() { ... }</code>
        </div>
        <div class="summary-card">
          <h3>Quy ước</h3>
          <p>Tên bắt đầu với "use"</p>
          <code>useCounter, useFetch, useToggle</code>
        </div>
        <div class="summary-card">
          <h3>Return</h3>
          <p>Object chứa state và methods</p>
          <code>return { count, increment }</code>
        </div>
        <div class="summary-card">
          <h3>Lợi ích</h3>
          <p>Reusable, Composable, Type-safe</p>
          <code>Kết hợp nhiều composables</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCounter } from '@/composables/useCounter'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useFetch } from '@/composables/useFetch'
import { useToggle } from '@/composables/useToggle'
import { useMouse } from '@/composables/useMouse'

// Demo 1: useCounter
const counter = useCounter(0)
const counter2 = useCounter(100)

// Demo 2: useLocalStorage
const storedName = useLocalStorage<string>('demo-name', '')

// Demo 3: useFetch
const fetchUser = useFetch<any>('https://jsonplaceholder.typicode.com/users/1')
// Không tự động fetch, cần gọi refetch()
const errorMessage = computed(() => fetchUser.error.value?.message ?? 'Unknown error')

// Demo 4: useToggle
const toggleDemo = useToggle(false)

// Demo 5: useMouse
const mouse = useMouse()

// Demo 6: Kết hợp composables
const combinedCounter = useCounter(0)
const combinedToggle = useToggle(false)
const savedCount = useLocalStorage<number>('saved-count', 0)

const saveCombined = () => {
  savedCount.value = combinedCounter.count.value
  combinedToggle.setTrue()
}
</script>

<style scoped>
.composables-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  font-size: 2.5rem;
  text-align: center;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
  text-align: center;
}

.section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.section h2 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.8rem;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.explanation-box {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.explanation-box p {
  line-height: 1.8;
  margin-bottom: 1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.feature-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
}

.feature-card h4 {
  margin-top: 0;
  color: white;
}

.demo-section {
  margin-top: 1.5rem;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.code-example {
  background: #2c3e50;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 4px;
  margin-top: 1rem;
  overflow-x: auto;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
}

.interactive-demo {
  margin-top: 1rem;
}

.demo-controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.counter-demo,
.toggle-demo,
.mouse-demo,
.storage-demo,
.fetch-demo,
.combined-demo {
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.counter-demo h4,
.toggle-demo h4,
.mouse-demo h4,
.storage-demo h4,
.fetch-demo h4,
.combined-demo h4 {
  margin-top: 0;
  color: #2c3e50;
}

.button-group {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  transition: all 0.3s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #42b983;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #35a372;
}

.btn-success {
  background: #4caf50;
  color: white;
}

.btn-success:hover {
  background: #45a049;
}

.btn-danger {
  background: #f44336;
  color: white;
}

.btn-danger:hover {
  background: #da190b;
}

.btn-secondary {
  background: #666;
  color: white;
}

.btn-secondary:hover {
  background: #555;
}

.demo-input {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  margin-top: 0.5rem;
}

.demo-input:focus {
  outline: none;
  border-color: #42b983;
}

.note {
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #fff3cd;
  border-radius: 4px;
}

.loading-state {
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 4px;
  margin-top: 1rem;
}

.error-state {
  padding: 1rem;
  background: #ffebee;
  border-radius: 4px;
  margin-top: 1rem;
  color: #c62828;
}

.success-state {
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 4px;
  margin-top: 1rem;
}

.success-state pre {
  background: white;
  padding: 0.5rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
}

.naming-rules {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.rule-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.rule-item h4 {
  margin-top: 0;
  color: #2c3e50;
}

.rule-item ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.best-practices {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.best-practices h2 {
  color: #1565c0;
}

.practices-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.practice-item {
  background: white;
  padding: 1rem;
  border-radius: 4px;
}

.practice-item h4 {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.practice-item ul {
  margin: 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.practice-item li {
  margin-bottom: 0.5rem;
}

.comparison-table {
  overflow-x: auto;
  margin-top: 1rem;
}

.comparison-table table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.comparison-table th,
.comparison-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.comparison-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.comparison-table tr:hover {
  background: #f5f5f5;
}

.composables-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.composable-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.composable-card h4 {
  margin-top: 0;
  color: #42b983;
}

.composable-card p {
  margin: 0.5rem 0;
  color: #666;
  line-height: 1.6;
}

.composable-card code {
  display: block;
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #e83e8c;
  margin-top: 0.5rem;
  word-break: break-all;
}

.summary {
  background: #f3e5f5;
  border: 2px solid #9c27b0;
}

.summary h2 {
  color: #6a1b9a;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.summary-card {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #9c27b0;
}

.summary-card h3 {
  margin-top: 0;
  color: #6a1b9a;
}

.summary-card p {
  color: #666;
  margin: 0.5rem 0;
  line-height: 1.6;
}

.summary-card code {
  display: block;
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #e83e8c;
  margin-top: 0.5rem;
  word-break: break-all;
}

@media (max-width: 768px) {
  .naming-rules,
  .practices-list,
  .features-grid,
  .composables-grid,
  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>

