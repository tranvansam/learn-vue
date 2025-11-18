<template>
  <div class="structure-view">
    <h1>📐 Cấu trúc chuẩn của Vue Component</h1>
    <p class="description">
      Hướng dẫn về cấu trúc và thứ tự các phần trong một Vue component để code dễ đọc, dễ maintain và tuân theo best practices.
    </p>

    <!-- Tổng quan -->
    <div class="section">
      <h2>📋 Tổng quan cấu trúc</h2>
      <div class="explanation-box">
        <p>
          Một Vue component thường có 3 phần chính: <code>&lt;template&gt;</code>, <code>&lt;script&gt;</code>, và <code>&lt;style&gt;</code>. 
          Trong phần <code>&lt;script&gt;</code>, có một thứ tự chuẩn để viết code.
        </p>
      </div>

      <div class="structure-overview">
        <div class="structure-card">
          <h3>1. Template</h3>
          <p>HTML markup, directives, components</p>
        </div>
        <div class="structure-card">
          <h3>2. Script</h3>
          <p>Logic, imports, lifecycle, methods</p>
        </div>
        <div class="structure-card">
          <h3>3. Style</h3>
          <p>CSS, scoped styles</p>
        </div>
      </div>
    </div>

    <!-- Cấu trúc Script Setup -->
    <div class="section">
      <h2>1️⃣ Cấu trúc Script Setup (Composition API)</h2>
      
      <div class="demo-section">
        <h3>Thứ tự chuẩn trong &lt;script setup&gt;</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// ========== 1. IMPORTS ==========
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MyComponent from './MyComponent.vue'
import type { User } from './types'

// ========== 2. PROPS & EMITS ==========
interface Props {
  title: string
  count?: number
}

const props = withDefaults(defineProps&lt;Props&gt;(), {
  count: 0
})

const emit = defineEmits&lt;{
  update: [value: number]
  submit: [data: object]
}&gt;()

// ========== 3. COMPOSABLES / HOOKS ==========
const router = useRouter()
const route = useRoute()

// ========== 4. REACTIVE STATE ==========
const count = ref(0)
const user = ref&lt;User | null&gt;(null)
const items = ref&lt;string[]&gt;([])

// ========== 5. COMPUTED PROPERTIES ==========
const doubleCount = computed(() => count.value * 2)
const fullName = computed(() => {
  return `${user.value?.firstName} ${user.value?.lastName}`
})

// ========== 6. WATCHERS ==========
watch(count, (newValue, oldValue) => {
  console.log(`Count changed: ${oldValue} → ${newValue}`)
})

watchEffect(() => {
  console.log(`Current count: ${count.value}`)
})

// ========== 7. LIFECYCLE HOOKS ==========
onBeforeMount(() => {
  console.log('Before mount')
})

onMounted(() => {
  console.log('Mounted')
  // Fetch data, setup listeners, etc.
})

onBeforeUpdate(() => {
  console.log('Before update')
})

onUpdated(() => {
  console.log('Updated')
})

onBeforeUnmount(() => {
  console.log('Before unmount')
  // Cleanup: remove listeners, clear timers
})

onUnmounted(() => {
  console.log('Unmounted')
})

// ========== 8. METHODS / FUNCTIONS ==========
const increment = () => {
  count.value++
}

const handleSubmit = async () => {
  try {
    await submitForm()
    emit('submit', { success: true })
  } catch (error) {
    console.error('Submit failed:', error)
  }
}

const fetchData = async () => {
  const response = await fetch('/api/data')
  const data = await response.json()
  items.value = data
}

// ========== 9. EXPOSE (nếu cần) ==========
defineExpose({
  increment,
  reset: () => { count.value = 0 }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Chi tiết từng phần -->
    <div class="section">
      <h2>2️⃣ Chi tiết từng phần</h2>

      <div class="detail-grid">
        <div class="detail-card">
          <h3>1. Imports</h3>
          <p>Import tất cả dependencies cần thiết</p>
          <div class="code-example" v-pre>
            <pre><code>// Vue core
import { ref, computed, watch } from 'vue'

// Vue Router
import { useRouter, useRoute } from 'vue-router'

// Components
import MyComponent from './MyComponent.vue'

// Types
import type { User, Product } from './types'

// Utilities
import { formatDate } from './utils'</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Nhóm imports theo category (Vue, Router, Components, Types, Utils)</li>
              <li>Dùng <code>type</code> keyword cho type imports để tree-shaking tốt hơn</li>
              <li>Đặt ở đầu file, dễ tìm và quản lý</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>2. Props & Emits</h3>
          <p>Định nghĩa props và emits ngay sau imports</p>
          <div class="code-example" v-pre>
            <pre><code>// Props
interface Props {
  title: string
  count?: number
}

const props = withDefaults(defineProps&lt;Props&gt;(), {
  count: 0
})

// Emits
const emit = defineEmits&lt;{
  update: [value: number]
  submit: [data: object]
}&gt;()</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Định nghĩa props và emits sớm để TypeScript hiểu đúng type</li>
              <li>Dùng <code>withDefaults</code> cho default values</li>
              <li>Document props và emits với JSDoc nếu cần</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>3. Composables / Hooks</h3>
          <p>Gọi composables và custom hooks</p>
          <div class="code-example" v-pre>
            <pre><code>// Vue Router
const router = useRouter()
const route = useRoute()

// Pinia stores
const userStore = useUserStore()

// Custom composables
const { data, loading, error } = useFetch('/api/users')
const { theme, toggleTheme } = useTheme()</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Composables thường trả về reactive state hoặc methods</li>
              <li>Đặt sau props/emits để có thể sử dụng trong toàn bộ component</li>
              <li>Nhóm theo chức năng (router, store, custom hooks)</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>4. Reactive State</h3>
          <p>Khai báo tất cả reactive state (ref, reactive)</p>
          <div class="code-example" v-pre>
            <pre><code>// Primitive values
const count = ref(0)
const name = ref('')
const isActive = ref(false)

// Objects
const user = ref&lt;User | null&gt;(null)
const formData = reactive({
  email: '',
  password: ''
})

// Arrays
const items = ref&lt;string[]&gt;([])
const todos = ref&lt;Todo[]&gt;([])</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Nhóm theo kiểu dữ liệu (primitives, objects, arrays)</li>
              <li>Dùng TypeScript types cho type safety</li>
              <li>Đặt tên rõ ràng, mô tả đúng mục đích</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>5. Computed Properties</h3>
          <p>Định nghĩa computed properties</p>
          <div class="code-example" v-pre>
            <pre><code>// Simple computed
const doubleCount = computed(() => count.value * 2)

// Complex computed
const fullName = computed(() => {
  if (!user.value) return ''
  return `${user.value.firstName} ${user.value.lastName}`
})

// Computed với dependencies
const filteredItems = computed(() => {
  return items.value.filter(item => item.active)
})</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Computed được cache, chỉ tính lại khi dependencies thay đổi</li>
              <li>Đặt sau reactive state vì phụ thuộc vào chúng</li>
              <li>Không nên có side effects trong computed</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>6. Watchers</h3>
          <p>Định nghĩa watchers và watchEffect</p>
          <div class="code-example" v-pre>
            <pre><code>// Watch single source
watch(count, (newValue, oldValue) => {
  console.log(`Count: ${oldValue} → ${newValue}`)
})

// Watch với options
watch(
  () => user.value.name,
  (newValue) => {
    console.log('Name changed:', newValue)
  },
  { immediate: true, deep: true }
)

// WatchEffect
watchEffect(() => {
  console.log(`Count: ${count.value}, Name: ${user.value?.name}`)
})</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Watch đặt sau computed vì có thể phụ thuộc vào computed</li>
              <li>Nhóm watch theo chức năng (form validation, API calls, etc.)</li>
              <li>Dùng watchEffect khi cần auto-tracking nhiều dependencies</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>7. Lifecycle Hooks</h3>
          <p>Định nghĩa lifecycle hooks theo thứ tự</p>
          <div class="code-example" v-pre>
            <pre><code>// 1. onBeforeMount
onBeforeMount(() => {
  // Setup trước khi mount
  console.log('Before mount')
})

// 2. onMounted
onMounted(() => {
  // Fetch data, setup DOM listeners
  fetchData()
  window.addEventListener('resize', handleResize)
})

// 3. onBeforeUpdate
onBeforeUpdate(() => {
  // Trước khi component update
  console.log('Before update')
})

// 4. onUpdated
onUpdated(() => {
  // Sau khi component update
  console.log('Updated')
})

// 5. onBeforeUnmount
onBeforeUnmount(() => {
  // Cleanup trước khi unmount
  window.removeEventListener('resize', handleResize)
  clearInterval(timer)
})

// 6. onUnmounted
onUnmounted(() => {
  // Cleanup sau khi unmount
  console.log('Unmounted')
})</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Thứ tự: beforeMount → mounted → beforeUpdate → updated → beforeUnmount → unmounted</li>
              <li>onMounted: Fetch data, setup listeners, initialize third-party libraries</li>
              <li>onBeforeUnmount/onUnmounted: Cleanup (remove listeners, clear timers, cancel requests)</li>
              <li>Không nên dùng onUpdated thường xuyên, có thể gây infinite loop</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>8. Methods / Functions</h3>
          <p>Định nghĩa methods và helper functions</p>
          <div class="code-example" v-pre>
            <pre><code>// Event handlers
const handleClick = () => {
  count.value++
}

const handleSubmit = async () => {
  try {
    await submitForm()
    emit('submit', { success: true })
  } catch (error) {
    console.error('Error:', error)
  }
}

// Business logic
const calculateTotal = (items: Item[]) => {
  return items.reduce((sum, item) => sum + item.price, 0)
}

// API calls
const fetchData = async () => {
  loading.value = true
  try {
    const response = await fetch('/api/data')
    const data = await response.json()
    items.value = data
  } catch (error) {
    error.value = error
  } finally {
    loading.value = false
  }
}

// Helper functions
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN').format(price)
}</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Nhóm methods theo chức năng (event handlers, business logic, API calls, helpers)</li>
              <li>Đặt tên rõ ràng: handleXxx cho event handlers, fetchXxx cho API calls</li>
              <li>Async functions nên có error handling</li>
              <li>Helper functions có thể extract ra file riêng nếu dùng nhiều nơi</li>
            </ul>
          </div>
        </div>

        <div class="detail-card">
          <h3>9. Expose (Optional)</h3>
          <p>Expose methods/properties cho parent component</p>
          <div class="code-example" v-pre>
            <pre><code>// Expose methods để parent có thể gọi
defineExpose({
  increment,
  reset: () => { count.value = 0 },
  getData: () => items.value
})

// Parent component có thể gọi:
// const childRef = ref()
// childRef.value?.increment()</code></pre>
          </div>
          <div class="notes-box">
            <h4>💡 Lưu ý:</h4>
            <ul>
              <li>Chỉ expose khi thực sự cần thiết</li>
              <li>Thường dùng cho imperative API (scroll, focus, etc.)</li>
              <li>Nên tránh expose quá nhiều, ưu tiên props/emits</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Template Structure -->
    <div class="section">
      <h2>3️⃣ Cấu trúc Template</h2>
      
      <div class="demo-section">
        <h3>Thứ tự chuẩn trong &lt;template&gt;</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;template&gt;
  &lt;!-- 1. Root element --&gt;
  &lt;div class="component-name"&gt;
    
    &lt;!-- 2. Conditional rendering (v-if) --&gt;
    &lt;div v-if="loading" class="loading"&gt;
      Đang tải...
    &lt;/div&gt;
    
    &lt;!-- 3. Main content --&gt;
    &lt;div v-else class="content"&gt;
      
      &lt;!-- 4. Header / Title --&gt;
      &lt;header class="header"&gt;
        &lt;h1&gt;{{ title }}&lt;/h1&gt;
      &lt;/header&gt;
      
      &lt;!-- 5. Form / Inputs --&gt;
      &lt;form @submit.prevent="handleSubmit"&gt;
        &lt;input v-model="formData.email" /&gt;
        &lt;button type="submit"&gt;Submit&lt;/button&gt;
      &lt;/form&gt;
      
      &lt;!-- 6. Lists (v-for) --&gt;
      &lt;ul&gt;
        &lt;li v-for="item in items" :key="item.id"&gt;
          {{ item.name }}
        &lt;/li&gt;
      &lt;/ul&gt;
      
      &lt;!-- 7. Child components --&gt;
      &lt;ChildComponent 
        :prop="value"
        @event="handler"
      /&gt;
      
      &lt;!-- 8. Footer / Actions --&gt;
      &lt;footer class="footer"&gt;
        &lt;button @click="handleCancel"&gt;Cancel&lt;/button&gt;
        &lt;button @click="handleSave"&gt;Save&lt;/button&gt;
      &lt;/footer&gt;
      
    &lt;/div&gt;
    
    &lt;!-- 9. Modals / Overlays (cuối cùng) --&gt;
    &lt;Modal v-if="showModal" @close="showModal = false" /&gt;
    
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>💡 Best Practices cho Template:</h3>
        <div class="practices-list">
          <div class="practice-item">
            <h4>✅ Nên làm:</h4>
            <ul>
              <li>Luôn có một root element (hoặc Fragment trong Vue 3)</li>
              <li>Dùng semantic HTML (header, main, footer, section)</li>
              <li>Đặt conditional rendering (v-if) ở đầu</li>
              <li>Nhóm nội dung liên quan lại với nhau</li>
              <li>Dùng key cho v-for</li>
              <li>Modals/Overlays đặt cuối cùng</li>
            </ul>
          </div>
          <div class="practice-item">
            <h4>❌ Không nên:</h4>
            <ul>
              <li>Nested quá sâu (tối đa 3-4 levels)</li>
              <li>Logic phức tạp trong template (dùng computed/methods)</li>
              <li>Inline styles quá nhiều (dùng classes)</li>
              <li>Quên key trong v-for</li>
              <li>Mix v-if và v-for trên cùng element</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Style Structure -->
    <div class="section">
      <h2>4️⃣ Cấu trúc Style</h2>
      
      <div class="demo-section">
        <h3>Thứ tự chuẩn trong &lt;style&gt;</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;style scoped&gt;
/* ========== 1. Component Root ========== */
.component-name {
  padding: 1rem;
  background: white;
}

/* ========== 2. Layout / Container ========== */
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
}

/* ========== 3. Typography ========== */
h1, h2, h3 {
  margin: 0;
  font-weight: bold;
}

.title {
  font-size: 1.5rem;
  color: #333;
}

/* ========== 4. Forms / Inputs ========== */
.form-group {
  margin-bottom: 1rem;
}

.input {
  padding: 0.5rem;
  border: 1px solid #ddd;
}

/* ========== 5. Buttons / Actions ========== */
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary {
  background: #42b983;
  color: white;
}

/* ========== 6. Lists / Items ========== */
.list {
  list-style: none;
  padding: 0;
}

.list-item {
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}

/* ========== 7. States (hover, active, disabled) ========== */
.btn:hover {
  opacity: 0.9;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ========== 8. Responsive / Media Queries ========== */
@media (max-width: 768px) {
  .container {
    padding: 0.5rem;
  }
  
  .header {
    flex-direction: column;
  }
}
&lt;/style&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>💡 Best Practices cho Style:</h3>
        <div class="practices-list">
          <div class="practice-item">
            <h4>✅ Nên làm:</h4>
            <ul>
              <li>Dùng <code>scoped</code> để tránh style leak</li>
              <li>Nhóm styles theo chức năng (layout, typography, forms, etc.)</li>
              <li>Dùng CSS variables cho colors, spacing</li>
              <li>Mobile-first approach cho responsive</li>
              <li>Dùng BEM hoặc similar naming convention</li>
            </ul>
          </div>
          <div class="practice-item">
            <h4>❌ Không nên:</h4>
            <ul>
              <li>Inline styles (trừ dynamic styles)</li>
              <li>!important (trừ khi thực sự cần)</li>
              <li>Deep selectors quá nhiều (::v-deep, :deep())</li>
              <li>Hardcode colors, spacing</li>
              <li>Quên responsive design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ hoàn chỉnh -->
    <div class="section">
      <h2>5️⃣ Ví dụ hoàn chỉnh</h2>
      
      <div class="demo-section">
        <h3>Component mẫu với cấu trúc chuẩn</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;template&gt;
  &lt;div class="user-profile"&gt;
    &lt;div v-if="loading" class="loading"&gt;Đang tải...&lt;/div&gt;
    
    &lt;div v-else class="content"&gt;
      &lt;header class="header"&gt;
        &lt;h1&gt;{{ user?.name || 'User Profile' }}&lt;/h1&gt;
      &lt;/header&gt;
      
      &lt;form @submit.prevent="handleSubmit"&gt;
        &lt;input v-model="formData.email" placeholder="Email" /&gt;
        &lt;button type="submit"&gt;Update&lt;/button&gt;
      &lt;/form&gt;
      
      &lt;ul class="todos"&gt;
        &lt;li v-for="todo in todos" :key="todo.id"&gt;
          {{ todo.text }}
        &lt;/li&gt;
      &lt;/ul&gt;
      
      &lt;UserCard :user="user" @update="handleUpdate" /&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
// ========== 1. IMPORTS ==========
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import UserCard from './UserCard.vue'
import type { User, Todo } from './types'

// ========== 2. PROPS & EMITS ==========
interface Props {
  userId: number
}

const props = defineProps&lt;Props&gt;()

const emit = defineEmits&lt;{
  updated: [user: User]
}&gt;()

// ========== 3. COMPOSABLES ==========
const router = useRouter()

// ========== 4. REACTIVE STATE ==========
const loading = ref(false)
const user = ref&lt;User | null&gt;(null)
const todos = ref&lt;Todo[]&gt;([])
const formData = reactive({
  email: '',
  name: ''
})

// ========== 5. COMPUTED ==========
const hasTodos = computed(() => todos.value.length &gt; 0)
const fullName = computed(() => {
  return user.value ? `${user.value.firstName} ${user.value.lastName}` : ''
})

// ========== 6. WATCHERS ==========
watch(
  () => props.userId,
  async (newId) => {
    await fetchUser(newId)
  },
  { immediate: true }
)

// ========== 7. LIFECYCLE ==========
onMounted(() => {
  console.log('Component mounted')
  fetchTodos()
})

onBeforeUnmount(() => {
  console.log('Component will unmount')
  // Cleanup
})

// ========== 8. METHODS ==========
const fetchUser = async (id: number) => {
  loading.value = true
  try {
    const response = await fetch(`/api/users/${id}`)
    user.value = await response.json()
  } catch (error) {
    console.error('Error:', error)
  } finally {
    loading.value = false
  }
}

const fetchTodos = async () => {
  const response = await fetch('/api/todos')
  todos.value = await response.json()
}

const handleSubmit = async () => {
  await updateUser(formData)
  emit('updated', user.value!)
}

const handleUpdate = (updatedUser: User) => {
  user.value = updatedUser
}
&lt;/script&gt;

&lt;style scoped&gt;
.user-profile {
  padding: 2rem;
}

.header {
  margin-bottom: 1rem;
}

.loading {
  text-align: center;
  padding: 2rem;
}
&lt;/style&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Checklist -->
    <div class="section checklist-section">
      <h2>✅ Checklist khi viết Component</h2>
      
      <div class="checklist-grid">
        <div class="checklist-card">
          <h3>Script Setup</h3>
          <ul class="checklist">
            <li>✅ Imports được nhóm và sắp xếp đúng</li>
            <li>✅ Props và Emits được định nghĩa sớm</li>
            <li>✅ Composables được gọi đúng chỗ</li>
            <li>✅ Reactive state được khai báo rõ ràng</li>
            <li>✅ Computed đặt sau state</li>
            <li>✅ Watchers đặt sau computed</li>
            <li>✅ Lifecycle hooks theo thứ tự</li>
            <li>✅ Methods được nhóm theo chức năng</li>
            <li>✅ Có error handling cho async functions</li>
            <li>✅ Cleanup trong onBeforeUnmount/onUnmounted</li>
          </ul>
        </div>

        <div class="checklist-card">
          <h3>Template</h3>
          <ul class="checklist">
            <li>✅ Có root element</li>
            <li>✅ Conditional rendering ở đầu</li>
            <li>✅ Semantic HTML</li>
            <li>✅ Key cho v-for</li>
            <li>✅ Không mix v-if và v-for</li>
            <li>✅ Modals/Overlays ở cuối</li>
            <li>✅ Không có logic phức tạp trong template</li>
          </ul>
        </div>

        <div class="checklist-card">
          <h3>Style</h3>
          <ul class="checklist">
            <li>✅ Dùng scoped</li>
            <li>✅ Styles được nhóm theo chức năng</li>
            <li>✅ Responsive design</li>
            <li>✅ Không dùng !important</li>
            <li>✅ CSS variables cho colors/spacing</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>Script Setup Order</h3>
          <ol>
            <li>Imports</li>
            <li>Props & Emits</li>
            <li>Composables</li>
            <li>Reactive State</li>
            <li>Computed</li>
            <li>Watchers</li>
            <li>Lifecycle Hooks</li>
            <li>Methods</li>
            <li>Expose (optional)</li>
          </ol>
        </div>
        <div class="summary-card">
          <h3>Template Order</h3>
          <ol>
            <li>Root element</li>
            <li>Conditional (v-if)</li>
            <li>Header/Title</li>
            <li>Forms/Inputs</li>
            <li>Lists (v-for)</li>
            <li>Child components</li>
            <li>Footer/Actions</li>
            <li>Modals/Overlays</li>
          </ol>
        </div>
        <div class="summary-card">
          <h3>Style Order</h3>
          <ol>
            <li>Component root</li>
            <li>Layout/Container</li>
            <li>Typography</li>
            <li>Forms/Inputs</li>
            <li>Buttons/Actions</li>
            <li>Lists/Items</li>
            <li>States (hover, active)</li>
            <li>Media queries</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Ví dụ component với cấu trúc chuẩn
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
</script>

<style scoped>
.structure-view {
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
  margin: 0;
}

.structure-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.structure-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
}

.structure-card h3 {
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

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.detail-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.detail-card h3 {
  margin-top: 0;
  color: #42b983;
  margin-bottom: 0.5rem;
}

.detail-card p {
  margin-bottom: 1rem;
  color: #666;
  line-height: 1.6;
}

.notes-box {
  margin-top: 1rem;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 4px;
  border-left: 3px solid #2196f3;
}

.notes-box h4 {
  margin-top: 0;
  color: #1565c0;
  font-size: 0.9rem;
}

.notes-box ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.notes-box li {
  margin: 0.5rem 0;
  font-size: 0.9rem;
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

.checklist-section {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.checklist-section h2 {
  color: #1565c0;
}

.checklist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.checklist-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.checklist-card h3 {
  margin-top: 0;
  color: #42b983;
  margin-bottom: 1rem;
}

.checklist {
  list-style: none;
  padding: 0;
  margin: 0;
}

.checklist li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.checklist li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #4caf50;
  font-weight: bold;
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
  gap: 1.5rem;
  margin-top: 1rem;
}

.summary-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #9c27b0;
}

.summary-card h3 {
  margin-top: 0;
  color: #6a1b9a;
  margin-bottom: 1rem;
}

.summary-card ol {
  margin: 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.summary-card li {
  margin: 0.5rem 0;
}

@media (max-width: 768px) {
  .detail-grid,
  .practices-list,
  .checklist-grid,
  .summary-grid,
  .structure-overview {
    grid-template-columns: 1fr;
  }
}
</style>

