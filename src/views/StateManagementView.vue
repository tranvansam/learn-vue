<template>
  <div class="state-management-view">
    <h1>🗄️ State Management: Pinia vs Vuex</h1>
    <p class="description">
      State management giúp quản lý state toàn cục trong ứng dụng Vue. 
      Tìm hiểu về Pinia (hiện đại) và Vuex (legacy).
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 State Management là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>State Management</strong> là cách quản lý và chia sẻ dữ liệu giữa các component 
          trong ứng dụng. Thay vì truyền props qua nhiều cấp (prop drilling), 
          bạn có thể lưu state ở một nơi tập trung và truy cập từ bất kỳ component nào.
        </p>
        <div class="problem-solution">
          <div class="problem" v-pre>
            <h4>❌ Vấn đề không có State Management:</h4>
            <pre><code>// Prop drilling - truyền qua nhiều cấp
&lt;App&gt;
  &lt;Header :user="user" /&gt;
    &lt;Navbar :user="user" /&gt;
      &lt;UserMenu :user="user" /&gt;
        &lt;UserAvatar :user="user" /&gt;  // Cần user ở đây!
&lt;/App&gt;</code></pre>
          </div>
          <div class="solution" v-pre>
            <h4>✅ Với State Management:</h4>
            <pre><code>// Bất kỳ component nào cũng có thể truy cập
&lt;UserAvatar&gt;
  // Lấy trực tiếp từ store
  const user = useUserStore()
&lt;/UserAvatar&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Pinia -->
    <div class="section">
      <h2>🍍 Pinia - State Management hiện đại</h2>
      
      <div class="explanation-box">
        <h3>Pinia là gì?</h3>
        <p>
          <strong>Pinia</strong> là state management library chính thức cho Vue 3, 
          được tạo ra bởi team Vue. Pinia là sự thay thế cho Vuex, 
          đơn giản hơn và có TypeScript support tốt hơn.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Đơn giản</strong> - API dễ học, ít boilerplate</li>
          <li>✅ <strong>TypeScript</strong> - Support TypeScript tốt</li>
          <li>✅ <strong>DevTools</strong> - Tích hợp Vue DevTools</li>
          <li>✅ <strong>Modular</strong> - Mỗi store là module riêng</li>
          <li>✅ <strong>Composition API</strong> - Tương thích với Composition API</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Cài đặt Pinia</h3>
        <div class="code-example" v-pre>
          <pre><code>npm install pinia

// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Tạo Store với Pinia</h3>
        <div class="code-example" v-pre>
          <pre><code>// stores/counter.ts
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  // State
  state: () => ({
    count: 0,
    name: 'Pinia Counter'
  }),
  
  // Getters (computed)
  getters: {
    doubleCount: (state) => state.count * 2,
    greeting: (state) => `Hello, ${state.name}!`
  },
  
  // Actions (methods)
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    },
    reset() {
      this.count = 0
    }
  }
})</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Sử dụng Store trong Component</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Count: {{ counter.count }}&lt;/p&gt;
    &lt;p&gt;Double: {{ counter.doubleCount }}&lt;/p&gt;
    &lt;button @click="counter.increment"&gt;+&lt;/button&gt;
    &lt;button @click="counter.decrement"&gt;-&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Pinia với Composition API Style</h3>
        <div class="code-example" v-pre>
          <pre><code>// stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // State (ref)
  const name = ref('')
  const age = ref(0)
  const isLoggedIn = ref(false)
  
  // Getters (computed)
  const isAdult = computed(() => age.value >= 18)
  const displayName = computed(() => 
    isLoggedIn.value ? name.value : 'Guest'
  )
  
  // Actions (functions)
  function login(userName: string, userAge: number) {
    name.value = userName
    age.value = userAge
    isLoggedIn.value = true
  }
  
  function logout() {
    name.value = ''
    age.value = 0
    isLoggedIn.value = false
  }
  
  return {
    // State
    name,
    age,
    isLoggedIn,
    // Getters
    isAdult,
    displayName,
    // Actions
    login,
    logout
  }
})</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Demo Pinia Store</h3>
        <div class="interactive-demo">
          <div class="store-demo">
            <h4>Counter Store (Pinia)</h4>
            <div class="counter-display">
              <p><strong>Count:</strong> {{ piniaCounter.count }}</p>
              <p><strong>Double Count:</strong> {{ piniaCounter.doubleCount }}</p>
              <p><strong>Greeting:</strong> {{ piniaCounter.greeting }}</p>
            </div>
            <div class="button-group">
              <button @click="piniaCounter.increment" class="btn btn-success">+</button>
              <button @click="piniaCounter.decrement" class="btn btn-danger">-</button>
              <button @click="piniaCounter.reset" class="btn btn-secondary">Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Vuex -->
    <div class="section">
      <h2>📦 Vuex - State Management truyền thống</h2>
      
      <div class="explanation-box">
        <h3>Vuex là gì?</h3>
        <p>
          <strong>Vuex</strong> là state management pattern + library cho Vue.js. 
          Vuex là giải pháp chính thức trước Pinia, hiện tại đang ở chế độ maintenance mode.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Mature</strong> - Đã được sử dụng rộng rãi</li>
          <li>✅ <strong>Strict</strong> - Enforce mutations pattern</li>
          <li>⚠️ <strong>Complex</strong> - Nhiều concepts (state, mutations, actions, getters)</li>
          <li>⚠️ <strong>TypeScript</strong> - Support không tốt như Pinia</li>
          <li>⚠️ <strong>Legacy</strong> - Đang được thay thế bởi Pinia</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Cài đặt Vuex</h3>
        <div class="code-example" v-pre>
          <pre><code>npm install vuex@4

// main.ts
import { createApp } from 'vue'
import { createStore } from 'vuex'
import App from './App.vue'

const store = createStore({
  state: {
    count: 0
  },
  mutations: {
    INCREMENT(state) {
      state.count++
    },
    DECREMENT(state) {
      state.count--
    }
  },
  actions: {
    increment({ commit }) {
      commit('INCREMENT')
    },
    decrement({ commit }) {
      commit('DECREMENT')
    }
  },
  getters: {
    doubleCount: (state) => state.count * 2
  }
})

const app = createApp(App)
app.use(store)
app.mount('#app')</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Vuex Store Structure</h3>
        <div class="code-example" v-pre>
          <pre><code>// store/index.ts
import { createStore } from 'vuex'

export default createStore({
  // State - Dữ liệu
  state: {
    count: 0,
    user: null
  },
  
  // Mutations - Thay đổi state (sync only)
  mutations: {
    SET_COUNT(state, value) {
      state.count = value
    },
    SET_USER(state, user) {
      state.user = user
    }
  },
  
  // Actions - Thực hiện logic, gọi mutations (có thể async)
  actions: {
    increment({ commit }) {
      commit('SET_COUNT', this.state.count + 1)
    },
    async fetchUser({ commit }, userId) {
      const user = await api.getUser(userId)
      commit('SET_USER', user)
    }
  },
  
  // Getters - Computed properties
  getters: {
    doubleCount: (state) => state.count * 2,
    isLoggedIn: (state) => state.user !== null
  },
  
  // Modules - Chia store thành modules
  modules: {
    user: userModule,
    cart: cartModule
  }
})</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Sử dụng Vuex trong Component</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Count: {{ count }}&lt;/p&gt;
    &lt;p&gt;Double: {{ doubleCount }}&lt;/p&gt;
    &lt;button @click="increment"&gt;+&lt;/button&gt;
    &lt;button @click="decrement"&gt;-&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

// State
const count = computed(() => store.state.count)

// Getters
const doubleCount = computed(() => store.getters.doubleCount)

// Actions
const increment = () => store.dispatch('increment')
const decrement = () => store.dispatch('decrement')
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Vuex Modules</h3>
        <div class="code-example" v-pre>
          <pre><code>// store/modules/user.js
const userModule = {
  namespaced: true,
  state: {
    name: '',
    email: ''
  },
  mutations: {
    SET_NAME(state, name) {
      state.name = name
    }
  },
  actions: {
    updateName({ commit }, name) {
      commit('SET_NAME', name)
    }
  },
  getters: {
    displayName: (state) => state.name || 'Guest'
  }
}

// Sử dụng với namespace
store.dispatch('user/updateName', 'John')
store.getters['user/displayName']</code></pre>
        </div>
      </div>
    </div>

    <!-- So sánh -->
    <div class="section">
      <h2>⚖️ So sánh Pinia vs Vuex</h2>
      
      <div class="comparison-section">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Pinia</th>
              <th>Vuex</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Vue Version</strong></td>
              <td>Vue 2 & 3</td>
              <td>Vue 2 & 3</td>
            </tr>
            <tr>
              <td><strong>API Style</strong></td>
              <td>Options & Composition</td>
              <td>Options only</td>
            </tr>
            <tr>
              <td><strong>TypeScript</strong></td>
              <td>✅ Excellent</td>
              <td>⚠️ Basic</td>
            </tr>
            <tr>
              <td><strong>Learning Curve</strong></td>
              <td>✅ Dễ học</td>
              <td>⚠️ Phức tạp hơn</td>
            </tr>
            <tr>
              <td><strong>Boilerplate</strong></td>
              <td>✅ Ít code</td>
              <td>⚠️ Nhiều code</td>
            </tr>
            <tr>
              <td><strong>Mutations</strong></td>
              <td>❌ Không cần</td>
              <td>✅ Bắt buộc</td>
            </tr>
            <tr>
              <td><strong>DevTools</strong></td>
              <td>✅ Support</td>
              <td>✅ Support</td>
            </tr>
            <tr>
              <td><strong>Modules</strong></td>
              <td>✅ Auto-namespaced</td>
              <td>⚠️ Manual namespace</td>
            </tr>
            <tr>
              <td><strong>Status</strong></td>
              <td>✅ Active development</td>
              <td>⚠️ Maintenance mode</td>
            </tr>
            <tr>
              <td><strong>Recommendation</strong></td>
              <td>✅ Dùng cho dự án mới</td>
              <td>⚠️ Chỉ dùng nếu đã có</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Cùng một chức năng</h3>
        <div class="side-by-side">
          <div class="code-comparison">
            <h4>Pinia</h4>
            <pre><code>// Store
export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    increment() {
      this.count++  // Trực tiếp thay đổi
    }
  }
})

// Component
const counter = useCounterStore()
counter.increment()  // Đơn giản!</code></pre>
          </div>
          <div class="code-comparison">
            <h4>Vuex</h4>
            <pre><code>// Store
export default createStore({
  state: { count: 0 },
  mutations: {
    INCREMENT(state) {
      state.count++
    }
  },
  actions: {
    increment({ commit }) {
      commit('INCREMENT')  // Phải qua mutation
    }
  }
})

// Component
store.dispatch('increment')  // Phức tạp hơn</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section">
      <h2>💡 Best Practices</h2>
      
      <div class="best-practices">
        <div class="practice-card">
          <h4>✅ Pinia Best Practices:</h4>
          <ul>
            <li>Dùng Composition API style cho dự án mới</li>
            <li>Mỗi store nên có một mục đích rõ ràng</li>
            <li>Đặt tên store rõ ràng, có ý nghĩa</li>
            <li>Sử dụng TypeScript để type safety</li>
            <li>Dùng getters cho computed values</li>
            <li>Actions cho async operations</li>
          </ul>
        </div>
        <div class="practice-card">
          <h4>✅ Vuex Best Practices:</h4>
          <ul>
            <li>Luôn dùng mutations để thay đổi state</li>
            <li>Dùng actions cho async operations</li>
            <li>Chia store thành modules khi lớn</li>
            <li>Dùng namespaced modules</li>
            <li>Đặt tên mutations UPPER_CASE</li>
            <li>Không mutate state trực tiếp trong actions</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Khi nào dùng gì -->
    <div class="section">
      <h2>🎯 Khi nào dùng gì?</h2>
      
      <div class="when-to-use">
        <div class="use-case-card">
          <h4>Dùng <strong>Pinia</strong> khi:</h4>
          <ul>
            <li>✅ Bắt đầu dự án mới</li>
            <li>✅ Cần TypeScript support tốt</li>
            <li>✅ Muốn code đơn giản, ít boilerplate</li>
            <li>✅ Làm việc với Vue 3</li>
            <li>✅ Muốn dùng Composition API style</li>
            <li>✅ Cần modular stores dễ dàng</li>
          </ul>
        </div>
        <div class="use-case-card">
          <h4>Dùng <strong>Vuex</strong> khi:</h4>
          <ul>
            <li>⚠️ Dự án cũ đã dùng Vuex</li>
            <li>⚠️ Team đã quen với Vuex</li>
            <li>⚠️ Cần strict mutation pattern</li>
            <li>⚠️ Làm việc với Vue 2 (Pinia vẫn support nhưng Vuex phổ biến hơn)</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Migration -->
    <div class="section">
      <h2>🔄 Migration từ Vuex sang Pinia</h2>
      
      <div class="explanation-box">
        <p>
          Nếu bạn có dự án đang dùng Vuex và muốn chuyển sang Pinia, 
          đây là hướng dẫn migration:
        </p>
      </div>

      <div class="migration-steps">
        <div class="step-card">
          <div class="step-number">1</div>
          <h4>Cài đặt Pinia</h4>
          <pre><code>npm install pinia</code></pre>
        </div>
        <div class="step-card">
          <div class="step-number">2</div>
          <h4>Thay thế trong main.ts</h4>
          <pre><code>// Cũ (Vuex)
import { createStore } from 'vuex'
app.use(createStore({...}))

// Mới (Pinia)
import { createPinia } from 'pinia'
app.use(createPinia())</code></pre>
        </div>
        <div class="step-card">
          <div class="step-number">3</div>
          <h4>Chuyển đổi Store</h4>
          <pre><code>// Vuex
state: { count: 0 }
mutations: { INCREMENT(state) {...} }
actions: { increment({ commit }) {...} }

// Pinia
state: () => ({ count: 0 })
actions: { increment() { this.count++ } }</code></pre>
        </div>
        <div class="step-card">
          <div class="step-number">4</div>
          <h4>Cập nhật Components</h4>
          <pre><code>// Vuex
const store = useStore()
store.dispatch('increment')

// Pinia
const counter = useCounterStore()
counter.increment()</code></pre>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>Pinia</h3>
          <p>State management hiện đại cho Vue. Đơn giản, TypeScript support tốt, ít boilerplate. Khuyến nghị cho dự án mới.</p>
        </div>
        <div class="summary-item">
          <h3>Vuex</h3>
          <p>State management truyền thống. Phức tạp hơn, cần mutations. Đang ở maintenance mode. Chỉ dùng nếu đã có trong dự án.</p>
        </div>
        <div class="summary-item">
          <h3>Khi nào dùng</h3>
          <p>Dự án mới → Pinia. Dự án cũ với Vuex → Giữ Vuex hoặc migrate dần sang Pinia.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

// Demo Pinia store
const piniaCounter = useCounterStore()
</script>

<style scoped>
.state-management-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  text-align: center;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  text-align: center;
}

.section {
  margin-bottom: 3rem;
}

h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.explanation-box {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.explanation-box h3 {
  margin-top: 0;
  color: #42b983;
}

.explanation-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.feature-list li {
  padding: 0.5rem 0;
  line-height: 1.6;
}

.problem-solution {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.problem,
.solution {
  padding: 1.5rem;
  border-radius: 8px;
}

.problem {
  background: #ffebee;
  border-left: 4px solid #f44336;
}

.solution {
  background: #e8f5e9;
  border-left: 4px solid #4CAF50;
}

.problem h4,
.solution h4 {
  margin-top: 0;
}

.problem pre,
.solution pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.demo-section {
  margin-top: 2rem;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.code-example {
  background: #2d2d2d;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  overflow-x: auto;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  color: #a9b7c6;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.interactive-demo {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.store-demo {
  text-align: center;
}

.store-demo h4 {
  color: #42b983;
  margin-top: 0;
}

.counter-display {
  margin: 1.5rem 0;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.counter-display p {
  margin: 0.5rem 0;
  font-size: 1.1rem;
}

.button-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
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

.btn-success {
  background: #4CAF50;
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

.comparison-section {
  margin-top: 2rem;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: 1rem;
}

.comparison-table th,
.comparison-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.comparison-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.comparison-table tr:hover {
  background: #f5f5f5;
}

.side-by-side {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.code-comparison {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.code-comparison h4 {
  margin-top: 0;
  color: #42b983;
}

.code-comparison pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.best-practices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.practice-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.practice-card h4 {
  margin-top: 0;
  color: #42b983;
}

.practice-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.practice-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.practice-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
}

.when-to-use {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.use-case-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.use-case-card h4 {
  margin-top: 0;
  color: #42b983;
}

.use-case-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.use-case-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.use-case-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
}

.migration-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.step-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  position: relative;
}

.step-number {
  position: absolute;
  top: -15px;
  left: 20px;
  background: #42b983;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.step-card h4 {
  margin-top: 1rem;
  color: #42b983;
}

.step-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.summary-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.summary-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-item h3 {
  margin-top: 0;
  color: white;
}

.summary-item p {
  margin: 0.5rem 0 0 0;
  line-height: 1.6;
}
</style>

