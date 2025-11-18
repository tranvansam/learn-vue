<template>
  <div class="provide-inject-view">
    <h1>💉 Provide/Inject trong Vue.js</h1>
    <p class="description">
      <strong>Provide/Inject</strong> cho phép component cha cung cấp dữ liệu cho tất cả component con 
      mà không cần truyền qua props ở mỗi cấp. Giải quyết vấn đề <strong>prop drilling</strong>.
    </p>

    <!-- Vấn đề Prop Drilling -->
    <div class="section">
      <h2>❌ Vấn đề: Prop Drilling</h2>
      <div class="explanation-box">
        <p>
          Khi bạn cần truyền dữ liệu từ component cha xuống component cháu (hoặc sâu hơn), 
          bạn phải truyền qua từng cấp component trung gian, ngay cả khi chúng không sử dụng dữ liệu đó.
        </p>
        <div class="code-example" v-pre>
          <pre><code>// ❌ Prop Drilling - Phải truyền qua mỗi cấp
&lt;Parent :theme="theme" :user="user"&gt;
  &lt;Child :theme="theme" :user="user"&gt;  &lt;!-- Không dùng nhưng phải truyền --&gt;
    &lt;Grandchild :theme="theme" :user="user"&gt;  &lt;!-- Mới dùng --&gt;
    &lt;/Grandchild&gt;
  &lt;/Child&gt;
&lt;/Parent&gt;</code></pre>
        </div>
        <div class="problem-list">
          <h4>Vấn đề:</h4>
          <ul>
            <li>❌ Code lặp lại, khó maintain</li>
            <li>❌ Component trung gian không cần nhưng vẫn phải nhận props</li>
            <li>❌ Khó refactor khi thay đổi cấu trúc</li>
            <li>❌ Props list dài và khó đọc</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Giải pháp: Provide/Inject -->
    <div class="section">
      <h2>✅ Giải pháp: Provide/Inject</h2>
      <div class="explanation-box">
        <p>
          <strong>Provide/Inject</strong> cho phép component cha "provide" dữ liệu và bất kỳ component con nào 
          (ở bất kỳ cấp độ nào) có thể "inject" để sử dụng trực tiếp.
        </p>
        <div class="code-example" v-pre>
          <pre><code>// ✅ Provide/Inject - Truyền trực tiếp
// Parent
&lt;script setup&gt;
import { provide } from 'vue'

const theme = ref('light')
const user = ref({ name: 'John', email: 'john@example.com' })

provide('theme', theme)
provide('user', user)
&lt;/script&gt;

// Grandchild (bỏ qua Child)
&lt;script setup&gt;
import { inject } from 'vue'

const theme = inject('theme')
const user = inject('user')
&lt;/script&gt;</code></pre>
        </div>
        <div class="benefits-list">
          <h4>Lợi ích:</h4>
          <ul>
            <li>✅ Không cần truyền qua component trung gian</li>
            <li>✅ Code gọn gàng, dễ maintain</li>
            <li>✅ Component trung gian không cần biết về dữ liệu</li>
            <li>✅ Dễ refactor và mở rộng</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Cú pháp cơ bản -->
    <div class="section">
      <h2>1️⃣ Cú pháp cơ bản</h2>
      
      <div class="demo-section">
        <h3>Provide (Component Cha)</h3>
        <div class="code-example" v-pre>
          <pre><code>import { provide, ref } from 'vue'

// Provide primitive value
provide('theme', 'light')

// Provide reactive value
const theme = ref('light')
provide('theme', theme)

// Provide object
const user = ref({
  name: 'John',
  email: 'john@example.com'
})
provide('user', user)

// Provide function
const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
provide('toggleTheme', toggleTheme)</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Inject (Component Con)</h3>
        <div class="code-example" v-pre>
          <pre><code>import { inject } from 'vue'

// Inject với default value
const theme = inject('theme', 'light')

// Inject reactive value
const theme = inject('theme')

// Inject với type
const user = inject&lt;Ref&lt;User&gt;&gt;('user')

// Inject function
const toggleTheme = inject&lt;() =&gt; void&gt;('toggleTheme')</code></pre>
        </div>
      </div>
    </div>

    <!-- Demo 1: Cơ bản -->
    <div class="section">
      <h2>2️⃣ Demo 1: Provide/Inject cơ bản</h2>
      
      <div class="demo-section">
        <h3>Ví dụ: Parent → Child → Grandchild</h3>
        <div class="code-example" v-pre>
          <pre><code>// Parent Component
&lt;script setup&gt;
import { ref, provide } from 'vue'

const theme = ref('light')
const user = ref({ name: 'John', email: 'john@example.com' })
const language = ref('vi')

provide('theme', theme)
provide('user', user)
provide('language', language)
&lt;/script&gt;

&lt;template&gt;
  &lt;Child&gt;
    &lt;Grandchild /&gt;
  &lt;/Child&gt;
&lt;/template&gt;

// Child Component (không cần nhận props)
&lt;script setup&gt;
// Không cần props, chỉ pass slot
&lt;/script&gt;

// Grandchild Component
&lt;script setup&gt;
import { inject } from 'vue'

const theme = inject('theme')
const user = inject('user')
const language = inject('language')
&lt;/script&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <ProvideInjectParent>
            <ProvideInjectChild>
              <ProvideInjectGrandchild />
            </ProvideInjectChild>
          </ProvideInjectParent>
          <p class="note">
            💡 Thử click các button ở bất kỳ component nào - tất cả đều cập nhật đồng bộ!
            Component Child không cần nhận props nhưng vẫn có thể pass slot xuống.
          </p>
        </div>
      </div>
    </div>

    <!-- Provide với default value -->
    <div class="section">
      <h2>3️⃣ Inject với Default Value</h2>
      
      <div class="demo-section">
        <h3>Khi component con có thể không có parent provide</h3>
        <div class="code-example" v-pre>
          <pre><code>// Component có thể dùng độc lập hoặc trong tree có provide
&lt;script setup&gt;
import { inject } from 'vue'

// Nếu không tìm thấy 'theme' từ parent, dùng 'light'
const theme = inject('theme', 'light')

// Với reactive
const theme = inject('theme', ref('light'))

// Với function
const toggleTheme = inject('toggleTheme', () => {
  console.log('No toggle function provided')
})
&lt;/script&gt;</code></pre>
        </div>
        <div class="warning-box">
          <h4>⚠️ Lưu ý:</h4>
          <ul>
            <li>Default value chỉ dùng khi không tìm thấy provide từ parent</li>
            <li>Nên luôn cung cấp default value để component có thể dùng độc lập</li>
            <li>Với TypeScript, có thể dùng <code>inject('key', defaultValue)</code> để type-safe</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Provide/Inject với TypeScript -->
    <div class="section">
      <h2>4️⃣ Provide/Inject với TypeScript</h2>
      
      <div class="demo-section">
        <h3>Type-safe với TypeScript</h3>
        <div class="code-example" v-pre>
          <pre><code>// Define types
interface User {
  name: string
  email: string
}

interface ThemeContext {
  theme: Ref&lt;'light' | 'dark'&gt;
  toggleTheme: () =&gt; void
}

// Provide với type
const theme = ref&lt;'light' | 'dark'&gt;('light')
provide&lt;Ref&lt;'light' | 'dark'&gt;&gt;('theme', theme)

// Inject với type
const theme = inject&lt;Ref&lt;'light' | 'dark'&gt;&gt;('theme')
const user = inject&lt;Ref&lt;User&gt;&gt;('user')
const toggleTheme = inject&lt;() =&gt; void&gt;('toggleTheme')

// Inject với default và type
const theme = inject&lt;Ref&lt;'light' | 'dark'&gt;&gt;('theme', ref('light'))</code></pre>
        </div>
      </div>
    </div>

    <!-- Symbol Keys -->
    <div class="section">
      <h2>5️⃣ Sử dụng Symbol Keys</h2>
      
      <div class="demo-section">
        <h3>Tại sao dùng Symbol?</h3>
        <p>
          Khi dùng string keys, có thể xảy ra xung đột tên giữa các composables hoặc libraries. 
          Symbol đảm bảo tính duy nhất.
        </p>
        <div class="code-example" v-pre>
          <pre><code>// ✅ Tốt: Dùng Symbol
// keys.ts
export const THEME_KEY = Symbol('theme')
export const USER_KEY = Symbol('user')

// Parent
import { THEME_KEY, USER_KEY } from './keys'
provide(THEME_KEY, theme)
provide(USER_KEY, user)

// Child
import { THEME_KEY, USER_KEY } from './keys'
const theme = inject(THEME_KEY)
const user = inject(USER_KEY)

// ❌ Có thể xung đột: Dùng string
provide('theme', theme)  // Có thể trùng với library khác
inject('theme')</code></pre>
        </div>
        <div class="info-box">
          <h4>💡 Best Practice:</h4>
          <ul>
            <li>Dùng Symbol cho các key quan trọng hoặc trong library</li>
            <li>String keys vẫn OK cho project nhỏ hoặc internal use</li>
            <li>Export keys từ file riêng để dễ quản lý</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Demo 2: Theme Provider -->
    <div class="section">
      <h2>6️⃣ Demo 2: Theme Provider Pattern</h2>
      
      <div class="demo-section">
        <h3>Pattern phổ biến: Theme Provider</h3>
        <div class="code-example" v-pre>
          <pre><code>// ThemeProvider.vue
&lt;script setup&gt;
import { ref, provide, computed } from 'vue'

const theme = ref('light')
provide('theme', theme)

const isDark = computed(() =&gt; theme.value === 'dark')
provide('isDark', isDark)

const toggleTheme = () = {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
provide('toggleTheme', toggleTheme)
&lt;/script&gt;

// ThemeConsumer.vue
&lt;script setup&gt;
import { inject } from 'vue'

const theme = inject('theme')
const isDark = inject('isDark')
const toggleTheme = inject('toggleTheme')
&lt;/script&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <ThemeProvider>
            <div class="theme-demo-content">
              <h4>Theme Provider Demo</h4>
              <ThemeConsumer />
              <ThemeConsumer />
              <p class="note">
                💡 Tất cả ThemeConsumer đều nhận cùng theme từ ThemeProvider!
              </p>
            </div>
          </ThemeProvider>
        </div>
      </div>
    </div>

    <!-- Reactive Provide -->
    <div class="section">
      <h2>7️⃣ Provide Reactive Values</h2>
      
      <div class="demo-section">
        <h3>Quan trọng: Provide ref/reactive để reactive</h3>
        <div class="code-example" v-pre>
          <pre><code>// ❌ SAI: Không reactive
const count = 0
provide('count', count)  // Chỉ là giá trị tĩnh

// ✅ ĐÚNG: Reactive
const count = ref(0)
provide('count', count)  // Reactive, thay đổi sẽ update

// ✅ ĐÚNG: Provide object reactive
const state = reactive({
  count: 0,
  name: 'John'
})
provide('state', state)  // Tất cả properties đều reactive

// ✅ ĐÚNG: Provide computed
const doubleCount = computed(() =&gt; count.value * 2)
provide('doubleCount', doubleCount)</code></pre>
        </div>
        <div class="warning-box">
          <h4>⚠️ Lưu ý quan trọng:</h4>
          <ul>
            <li>Chỉ provide <code>ref</code>, <code>reactive</code>, hoặc <code>computed</code> để có reactivity</li>
            <li>Nếu provide primitive value, nó sẽ không reactive</li>
            <li>Inject sẽ nhận được cùng reference, nên thay đổi ở bất kỳ đâu đều update tất cả</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- So sánh với Props -->
    <div class="section">
      <h2>8️⃣ So sánh: Provide/Inject vs Props</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Props</th>
              <th>Provide/Inject</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Phạm vi</strong></td>
              <td>Chỉ parent → direct child</td>
              <td>Ancestor → bất kỳ descendant nào</td>
            </tr>
            <tr>
              <td><strong>Prop drilling</strong></td>
              <td>❌ Phải truyền qua từng cấp</td>
              <td>✅ Bỏ qua các cấp trung gian</td>
            </tr>
            <tr>
              <td><strong>Explicit</strong></td>
              <td>✅ Rõ ràng, dễ trace</td>
              <td>⚠️ Ẩn, khó trace hơn</td>
            </tr>
            <tr>
              <td><strong>Type safety</strong></td>
              <td>✅ Tốt với TypeScript</td>
              <td>✅ Tốt với TypeScript (cần type annotation)</td>
            </tr>
            <tr>
              <td><strong>Use case</strong></td>
              <td>Dữ liệu cụ thể cho component</td>
              <td>Global context (theme, config, user)</td>
            </tr>
            <tr>
              <td><strong>Flexibility</strong></td>
              <td>⚠️ Phải định nghĩa props</td>
              <td>✅ Linh hoạt, có thể inject nhiều</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Khi nào dùng -->
    <div class="section">
      <h2>9️⃣ Khi nào dùng Provide/Inject?</h2>
      
      <div class="use-cases-grid">
        <div class="use-case-card good">
          <h4>✅ Nên dùng khi:</h4>
          <ul>
            <li>Theme, language, config toàn cục</li>
            <li>User context, authentication</li>
            <li>Form context (FormProvider pattern)</li>
            <li>Modal/Dialog context</li>
            <li>Component library (provide utilities)</li>
            <li>Tránh prop drilling qua nhiều cấp</li>
          </ul>
        </div>
        <div class="use-case-card bad">
          <h4>❌ Không nên dùng khi:</h4>
          <ul>
            <li>Dữ liệu chỉ cần cho direct child (dùng props)</li>
            <li>Dữ liệu cần 2-way binding (dùng v-model)</li>
            <li>State management phức tạp (dùng Pinia/Vuex)</li>
            <li>Dữ liệu cần share giữa siblings (dùng store hoặc parent state)</li>
            <li>Chỉ có 1-2 cấp component (props đơn giản hơn)</li>
          </ul>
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
            <li>Dùng Symbol keys cho production code</li>
            <li>Provide reactive values (ref, reactive, computed)</li>
            <li>Cung cấp default values khi inject</li>
            <li>Type-safe với TypeScript</li>
            <li>Document các keys được provide</li>
            <li>Nhóm related values vào một object</li>
            <li>Dùng naming convention rõ ràng</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Provide quá nhiều values riêng lẻ (nên group)</li>
            <li>Provide primitive values (không reactive)</li>
            <li>Inject mà không có default (có thể undefined)</li>
            <li>Mutate injected values trực tiếp (nên dùng methods)</li>
            <li>Dùng cho state management phức tạp (dùng Pinia)</li>
            <li>Provide ở component quá sâu (nên ở root hoặc gần root)</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>Provide</h3>
          <p>Component cha cung cấp dữ liệu</p>
          <code>provide('key', value)</code>
        </div>
        <div class="summary-card">
          <h3>Inject</h3>
          <p>Component con nhận dữ liệu</p>
          <code>inject('key', defaultValue)</code>
        </div>
        <div class="summary-card">
          <h3>Reactive</h3>
          <p>Provide ref/reactive để reactive</p>
          <code>provide('theme', ref('light'))</code>
        </div>
        <div class="summary-card">
          <h3>Use Case</h3>
          <p>Theme, config, context toàn cục</p>
          <code>Tránh prop drilling</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProvideInjectParent from '@/components/ProvideInjectParent.vue'
import ProvideInjectChild from '@/components/ProvideInjectChild.vue'
import ProvideInjectGrandchild from '@/components/ProvideInjectGrandchild.vue'
import ThemeProvider from '@/components/ThemeProvider.vue'
import ThemeConsumer from '@/components/ThemeConsumer.vue'
</script>

<style scoped>
.provide-inject-view {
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

.problem-list,
.benefits-list {
  margin-top: 1rem;
  padding: 1rem;
  background: #fff3cd;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.problem-list h4,
.benefits-list h4 {
  margin-top: 0;
  color: #856404;
}

.problem-list ul,
.benefits-list ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.benefits-list {
  background: #d4edda;
  border-left-color: #28a745;
}

.benefits-list h4 {
  color: #155724;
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
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
}

.note {
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
  margin-top: 1rem;
  padding: 0.75rem;
  background: #fff3cd;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.warning-box,
.info-box {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
}

.warning-box {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
}

.warning-box h4 {
  margin-top: 0;
  color: #856404;
}

.warning-box ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.info-box {
  background: #d1ecf1;
  border-left: 4px solid #17a2b8;
}

.info-box h4 {
  margin-top: 0;
  color: #0c5460;
}

.info-box ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
  line-height: 1.8;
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

.use-cases-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.use-case-card {
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid;
}

.use-case-card.good {
  background: #d4edda;
  border-left-color: #28a745;
}

.use-case-card.bad {
  background: #f8d7da;
  border-left-color: #dc3545;
}

.use-case-card h4 {
  margin-top: 0;
}

.use-case-card ul {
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

.theme-demo-content {
  padding: 1rem;
}

@media (max-width: 768px) {
  .use-cases-grid,
  .practices-list {
    grid-template-columns: 1fr;
  }
}
</style>



