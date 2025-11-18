<template>
  <div class="reactivity-view">
    <h1>⚡ Reactivity trong Vue.js</h1>
    shallowRef() → chỉ reactive ở .value, không theo dõi bên trong
    <br>
    shallowReactive() → chỉ reactive level 1, không theo dõi cấp sâu hơn
    <br>

    <p class="description">
      Reactivity là khả năng Vue tự động cập nhật UI khi dữ liệu thay đổi. 
      Đây là một trong những tính năng cốt lõi của Vue.
    </p>

    <!-- Reactivity là gì -->
    <div class="section">
      <h2>📖 Reactivity là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Reactivity</strong> trong Vue cho phép bạn khai báo dữ liệu một lần, 
          và Vue sẽ tự động theo dõi các thay đổi và cập nhật UI tương ứng.
        </p>
        <div class="demo-box">
          <div class="demo-item">
            <h4>Ví dụ đơn giản:</h4>
            <input v-model="simpleMessage" type="text" placeholder="Nhập text..." class="demo-input" />
            <p class="output">Kết quả: <strong>{{ simpleMessage }}</strong></p>
            <p class="note">💡 Khi bạn nhập, UI tự động cập nhật ngay lập tức!</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cách hoạt động -->
    <div class="section">
      <h2>🔍 Reactivity hoạt động như thế nào?</h2>
      <div class="how-it-works">
        <div class="step-card">
          <div class="step-number">1</div>
          <h3>Proxy-based Reactivity</h3>
          <p>
            Vue 3 sử dụng <strong>JavaScript Proxy</strong> để theo dõi các thay đổi. 
            Khi bạn truy cập hoặc thay đổi giá trị, Proxy sẽ bắt được và kích hoạt cập nhật.
          </p>
        </div>
        <div class="step-card">
          <div class="step-number">2</div>
          <h3>Dependency Tracking</h3>
          <p>
            Vue theo dõi các "dependencies" (phụ thuộc) - những giá trị được sử dụng trong template. 
            Khi dependency thay đổi, Vue biết cần cập nhật phần nào.
          </p>
        </div>
        <div class="step-card">
          <div class="step-number">3</div>
          <h3>Automatic Updates</h3>
          <p>
            Vue tự động re-render các component khi dependencies thay đổi, 
            sử dụng Virtual DOM để tối ưu hiệu năng.
          </p>
        </div>
      </div>
    </div>

    <!-- Ref vs Reactive -->
    <div class="section">
      <h2>⚖️ ref vs reactive - So sánh chi tiết</h2>
      
      <div class="comparison-intro">
        <p>
          Trong Vue 3 Composition API, có 2 cách chính để tạo reactive data: 
          <code>ref()</code> và <code>reactive()</code>. Mỗi cách có ưu nhược điểm riêng.
        </p>
      </div>

      <!-- ref -->
      <div class="comparison-section">
        <div class="method-header ref-header">
          <h3>📦 ref()</h3>
          <span class="badge">Primitive values</span>
        </div>
        
        <div class="method-content">
          <div class="usage-box">
            <h4>Cách sử dụng:</h4>
            <pre><code>import { ref } from 'vue'

// Tạo ref
const count = ref()
const name = ref('Vue')

// Truy cập giá trị
console.log(count.value)  // 0
console.log(name.value)    // 'Vue'

// Thay đổi giá trị
count.value++
name.value = 'Vue 3'</code></pre>
          </div>

          <div class="characteristics">
            <h4>Đặc điểm:</h4>
            <ul>
              <li>✅ Phù hợp cho <strong>primitive values</strong> (string, number, boolean)</li>
              <li>✅ Có thể dùng cho <strong>objects và arrays</strong></li>
              <li>✅ Cần dùng <code>.value</code> để truy cập/thay đổi giá trị</li>
              <li>✅ Có thể <strong>reassign</strong> (gán lại) toàn bộ object</li>
              <li>✅ Dễ dàng <strong>destructure</strong> mà không mất reactivity</li>
              <li>✅ TypeScript support tốt</li>
            </ul>
          </div>

          <div class="live-demo">
            <h4>Ví dụ thực tế:</h4>
            <div class="demo-container">
              <div class="demo-controls">
                <button @click="refCount--" class="btn btn-danger">-</button>
                <span class="count-display">{{ refCount }}</span>
                <button @click="refCount++" class="btn btn-success">+</button>
              </div>
              <div class="demo-controls">
                <input v-model="refName" type="text" placeholder="Nhập tên" class="demo-input" />
                <p class="output">Xin chào: <strong>{{ refName }}</strong></p>
              </div>
              <div class="code-preview">
                <strong>Code:</strong>
                <pre><code>const refCount = ref(0)
const refName = ref('Vue')</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- reactive -->
      <div class="comparison-section">
        <div class="method-header reactive-header">
          <h3>🔄 reactive()</h3>
          <span class="badge">Objects & Arrays</span>
        </div>
        
        <div class="method-content">
          <div class="usage-box">
            <h4>Cách sử dụng:</h4>
            <pre><code>import { reactive } from 'vue'

// Tạo reactive object
const state = reactive({
  count: 0,
  name: 'Vue',
  user: {
    age: 25
  }
})

// Truy cập trực tiếp (không cần .value)
console.log(state.count)  // 0
console.log(state.name)  // 'Vue'

// Thay đổi giá trị
state.count++
state.name = 'Vue 3'
state.user.age = 26</code></pre>
          </div>

          <div class="characteristics">
            <h4>Đặc điểm:</h4>
            <ul>
              <li>✅ Phù hợp cho <strong>objects và arrays</strong></li>
              <li>❌ <strong>Không</strong> dùng được cho primitive values</li>
              <li>✅ Truy cập <strong>trực tiếp</strong> không cần <code>.value</code></li>
              <li>❌ <strong>Không thể</strong> reassign toàn bộ object (mất reactivity)</li>
              <li>❌ Khi <strong>destructure</strong> sẽ mất reactivity</li>
              <li>✅ Syntax gần giống với object thông thường</li>
            </ul>
          </div>

          <div class="live-demo">
            <h4>Ví dụ thực tế:</h4>
            <div class="demo-container">
              <div class="demo-controls">
                <button @click="reactiveState.count--" class="btn btn-danger">-</button>
                <span class="count-display">{{ reactiveState.count }}</span>
                <button @click="reactiveState.count++" class="btn btn-success">+</button>
              </div>
              <div class="demo-controls">
                <input v-model="reactiveState.name" type="text" placeholder="Nhập tên" class="demo-input" />
                <p class="output">Xin chào: <strong>{{ reactiveState.name }}</strong></p>
              </div>
              <div class="demo-controls">
                <input v-model.number="reactiveState.user.age" type="number" placeholder="Tuổi" class="demo-input" />
                <p class="output">Tuổi: <strong>{{ reactiveState.user.age }}</strong></p>
              </div>
              <div class="code-preview">
                <strong>Code:</strong>
                <pre><code>const reactiveState = reactive({
  count: 0,
  name: 'Vue',
  user: { age: 25 }
})</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- So sánh bảng -->
      <div class="comparison-table-section">
        <h3>📊 Bảng so sánh</h3>
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tính năng</th>
              <th>ref()</th>
              <th>reactive()</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Kiểu dữ liệu</strong></td>
              <td>Mọi kiểu (primitive, object, array)</td>
              <td>Chỉ object và array</td>
            </tr>
            <tr>
              <td><strong>Truy cập giá trị</strong></td>
              <td>Cần <code>.value</code></td>
              <td>Trực tiếp</td>
            </tr>
            <tr>
              <td><strong>Reassign</strong></td>
              <td>✅ Có thể</td>
              <td>❌ Không thể</td>
            </tr>
            <tr>
              <td><strong>Destructure</strong></td>
              <td>✅ Giữ reactivity</td>
              <td>❌ Mất reactivity</td>
            </tr>
            <tr>
              <td><strong>TypeScript</strong></td>
              <td>✅ Support tốt</td>
              <td>⚠️ Cần type annotation</td>
            </tr>
            <tr>
              <td><strong>Use case</strong></td>
              <td>Primitive values, single values</td>
              <td>Complex objects, state management</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Khi nào dùng gì -->
      <div class="when-to-use">
        <h3>🎯 Khi nào dùng gì?</h3>
        <div class="use-cases">
          <div class="use-case-card">
            <h4>Dùng <code>ref()</code> khi:</h4>
            <ul>
              <li>✅ Làm việc với primitive values (string, number, boolean)</li>
              <li>✅ Cần reassign giá trị</li>
              <li>✅ Cần destructure mà vẫn giữ reactivity</li>
              <li>✅ Làm việc với single value</li>
              <li>✅ Cần TypeScript support tốt</li>
            </ul>
          </div>
          <div class="use-case-card">
            <h4>Dùng <code>reactive()</code> khi:</h4>
            <ul>
              <li>✅ Làm việc với object/array phức tạp</li>
              <li>✅ Quản lý state của component</li>
              <li>✅ Muốn syntax gần với object thông thường</li>
              <li>✅ Không cần reassign toàn bộ object</li>
              <li>✅ Không cần destructure</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Ví dụ nâng cao -->
    <div class="section">
      <h2>🚀 Ví dụ nâng cao</h2>
      
      <div class="advanced-examples">
        <div class="example-card">
          <h3>Ví dụ 1: Destructuring với ref</h3>
          <div class="code-example">
            <pre><code>// ✅ ref - Giữ reactivity khi destructure
const user = ref({ name: 'John', age: 25 })
const { name, age } = user.value  // Destructure OK

// ❌ reactive - Mất reactivity khi destructure
const user = reactive({ name: 'John', age: 25 })
const { name, age } = user  // Mất reactivity!</code></pre>
          </div>
          <div class="demo-container">
            <div class="demo-item">
              <h4>ref destructure:</h4>
              <p>Name: {{ refUser.name }}, Age: {{ refUser.age }}</p>
              <button @click="refUser.age++" class="btn btn-small">Tăng tuổi</button>
            </div>
          </div>
        </div>

        <div class="example-card">
          <h3>Ví dụ 2: Reassign với ref</h3>
          <div class="code-example">
            <pre><code>// ✅ ref - Có thể reassign
const user = ref({ name: 'John' })
user.value = { name: 'Jane' }  // OK!

// ❌ reactive - Không thể reassign
const user = reactive({ name: 'John' })
user = { name: 'Jane' }  // Mất reactivity!</code></pre>
          </div>
          <div class="demo-container">
            <div class="demo-item">
              <h4>ref reassign:</h4>
              <p>User: {{ JSON.stringify(refUserReassign) }}</p>
              <button @click="refUserReassign = { name: 'Jane', age: 30 }" class="btn btn-small">
                Reassign
              </button>
            </div>
          </div>
        </div>

        <div class="example-card">
          <h3>Ví dụ 3: Nested objects</h3>
          <div class="code-example">
            <pre><code>// Cả ref và reactive đều hoạt động tốt với nested
const state = reactive({
  user: {
    profile: {
      name: 'John'
    }
  }
})

state.user.profile.name = 'Jane'  // ✅ Reactive</code></pre>
          </div>
          <div class="demo-container">
            <div class="demo-item">
              <h4>Nested reactive:</h4>
              <p>Name: {{ nestedState.user.profile.name }}</p>
              <input 
                v-model="nestedState.user.profile.name" 
                type="text" 
                placeholder="Nhập tên"
                class="demo-input"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Best practices -->
    <div class="section">
      <h2>💡 Best Practices</h2>
      <div class="best-practices">
        <div class="practice-card">
          <h4>✅ Nên làm:</h4>
          <ul>
            <li>Dùng <code>ref()</code> cho primitive values</li>
            <li>Dùng <code>reactive()</code> cho state objects phức tạp</li>
            <li>Kết hợp cả hai khi cần thiết</li>
            <li>Dùng <code>toRefs()</code> để destructure reactive mà vẫn giữ reactivity</li>
            <li>Đặt tên rõ ràng: <code>count</code> (ref) vs <code>state</code> (reactive)</li>
          </ul>
        </div>
        <div class="practice-card">
          <h4>❌ Tránh:</h4>
          <ul>
            <li>Destructure reactive object trực tiếp</li>
            <li>Reassign reactive object</li>
            <li>Dùng reactive cho primitive values</li>
            <li>Trộn lẫn ref và reactive không cần thiết</li>
            <li>Quên <code>.value</code> khi dùng ref</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- toRefs -->
    <div class="section">
      <h2>🔧 toRefs() - Giải pháp cho destructure</h2>
      <div class="torefs-explanation">
        <p>
          Nếu bạn muốn destructure một reactive object mà vẫn giữ reactivity, 
          hãy dùng <code>toRefs()</code>:
        </p>
        <div class="code-example">
          <pre><code>import { reactive, toRefs } from 'vue'

const state = reactive({
  name: 'Vue',
  age: 3
})

// ✅ Destructure với toRefs - Giữ reactivity
const { name, age } = toRefs(state)

// Bây giờ name và age là ref, cần dùng .value
console.log(name.value)  // 'Vue'
age.value = 4</code></pre>
        </div>
        <div class="demo-container">
          <div class="demo-item">
            <h4>toRefs demo:</h4>
            <p>Name: {{ toRefsName }}, Age: {{ toRefsAge }}</p>
            <button @click="toRefsAge++" class="btn btn-small">Tăng tuổi</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="summary-section">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>ref()</h3>
          <p>Dùng cho primitive values, single values, khi cần reassign hoặc destructure.</p>
        </div>
        <div class="summary-item">
          <h3>reactive()</h3>
          <p>Dùng cho objects/arrays phức tạp, state management, khi muốn syntax tự nhiên.</p>
        </div>
        <div class="summary-item">
          <h3>toRefs()</h3>
          <p>Dùng để destructure reactive object mà vẫn giữ reactivity.</p>
        </div>
      </div>
      <p class="final-note">
        <strong>Lưu ý:</strong> Cả hai đều reactive và tự động cập nhật UI. 
        Chọn cái nào phụ thuộc vào use case cụ thể của bạn!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs } from 'vue'

// Simple reactivity demo
const simpleMessage = ref('')

// ref examples
const refCount = ref(0)
const refName = ref('Vue')

// reactive examples
const reactiveState = reactive({
  count: 0,
  name: 'Vue',
  user: {
    age: 25
  }
})

// Advanced examples
const refUser = ref({ name: 'John', age: 25 })
const refUserReassign = ref({ name: 'John', age: 25 })

const nestedState = reactive({
  user: {
    profile: {
      name: 'John'
    }
  }
})

// toRefs example
const toRefsState = reactive({
  name: 'Vue',
  age: 3
})
const { name: toRefsName, age: toRefsAge } = toRefs(toRefsState)
</script>

<style scoped>
.reactivity-view {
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
  margin-bottom: 1rem;
}

.explanation-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.demo-box {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
}

.demo-item {
  margin: 1rem 0;
}

.demo-input {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  max-width: 300px;
}

.output {
  margin-top: 0.5rem;
  color: #666;
}

.note {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
  margin-top: 0.5rem;
}

.how-it-works {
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

.step-card h3 {
  color: #42b983;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.step-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.comparison-intro {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.comparison-intro p {
  margin: 0;
  line-height: 1.8;
}

.comparison-intro code {
  background: white;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e83e8c;
  font-family: 'Courier New', monospace;
}

.comparison-section {
  margin-bottom: 3rem;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.method-header {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ref-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.reactive-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.method-header h3 {
  margin: 0;
  color: white;
  border: none;
}

.badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
}

.method-content {
  padding: 1.5rem;
}

.usage-box {
  background: #2d2d2d;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.usage-box h4 {
  color: white;
  margin-top: 0;
  margin-bottom: 1rem;
}

.usage-box pre {
  margin: 0;
  overflow-x: auto;
}

.usage-box code {
  color: #a9b7c6;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.characteristics {
  margin-bottom: 1.5rem;
}

.characteristics h4 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.characteristics ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.characteristics li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.characteristics li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
}

.live-demo {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
}

.live-demo h4 {
  margin-top: 0;
  color: #2c3e50;
}

.demo-container {
  margin-top: 1rem;
}

.demo-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.count-display {
  font-size: 1.5rem;
  font-weight: bold;
  color: #42b983;
  min-width: 60px;
  text-align: center;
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

.btn-small {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}

.code-preview {
  margin-top: 1rem;
  padding: 1rem;
  background: #2d2d2d;
  border-radius: 4px;
}

.code-preview strong {
  color: white;
  display: block;
  margin-bottom: 0.5rem;
}

.code-preview pre {
  margin: 0;
  overflow-x: auto;
}

.code-preview code {
  color: #a9b7c6;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
}

.comparison-table-section {
  margin-top: 3rem;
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

.comparison-table code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.when-to-use {
  margin-top: 3rem;
}

.use-cases {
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
  color: #42b983;
  margin-top: 0;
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

.advanced-examples {
  display: grid;
  gap: 2rem;
  margin-top: 1.5rem;
}

.example-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.example-card h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
}

.code-example {
  background: #2d2d2d;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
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
}

.practice-card h4 {
  margin-top: 0;
  margin-bottom: 1rem;
}

.practice-card:first-child h4 {
  color: #4CAF50;
}

.practice-card:last-child h4 {
  color: #f44336;
}

.practice-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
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
}

.practice-card:first-child li::before {
  background: #4CAF50;
}

.practice-card:last-child li::before {
  background: #f44336;
}

.torefs-explanation {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
}

.torefs-explanation p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.summary-section {
  margin-top: 3rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  border-radius: 12px;
  color: white;
}

.summary-section h2 {
  color: white;
  border: none;
  margin-top: 0;
}

.summary-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.summary-item {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.summary-item h3 {
  margin-top: 0;
  color: white;
}

.summary-item p {
  margin: 0.5rem 0 0 0;
  line-height: 1.6;
}

.final-note {
  margin-top: 1.5rem;
  font-size: 1.1rem;
  text-align: center;
}
</style>

