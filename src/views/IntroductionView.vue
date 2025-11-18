<template>
  <div class="introduction-view">
    <h1>🎯 Vue.js là gì?</h1>
    
    <div class="intro-section">
      <div class="definition-box">
        <h2>📖 Định nghĩa</h2>
        <p>
          <strong>Vue.js</strong> (hay Vue) là một <strong>JavaScript framework</strong> tiến bộ, 
          được sử dụng để xây dựng giao diện người dùng (UI) và ứng dụng web một trang (SPA - Single Page Application).
        </p>
        <p>
          Vue được tạo ra bởi <strong>Evan You</strong> vào năm 2014, và hiện tại là một trong những 
          framework frontend phổ biến nhất thế giới.
        </p>
      </div>
    </div>

    <div class="why-section">
      <h2>💡 Vì sao nên học Vue.js?</h2>
      <div class="reasons-grid">
        <div class="reason-card">
          <div class="icon">📚</div>
          <h3>Dễ học</h3>
          <p>
            Vue có cú pháp đơn giản, gần gũi với HTML/CSS/JS thuần. 
            Người mới có thể bắt đầu nhanh chóng.
          </p>
        </div>
        
        <div class="reason-card">
          <div class="icon">⚡</div>
          <h3>Hiệu năng cao</h3>
          <p>
            Virtual DOM và reactive system giúp Vue render nhanh và tối ưu.
            Bundle size nhỏ gọn (~34KB gzipped).
          </p>
        </div>
        
        <div class="reason-card">
          <div class="icon">🔧</div>
          <h3>Linh hoạt</h3>
          <p>
            Có thể tích hợp từng phần vào dự án hiện có hoặc xây dựng ứng dụng lớn từ đầu.
            Hỗ trợ cả Options API và Composition API.
          </p>
        </div>
        
        <div class="reason-card">
          <div class="icon">🌐</div>
          <h3>Cộng đồng lớn</h3>
          <p>
            Cộng đồng phát triển mạnh, nhiều tài liệu, plugin và component sẵn có.
            Được sử dụng bởi nhiều công ty lớn.
          </p>
        </div>
        
        <div class="reason-card">
          <div class="icon">📦</div>
          <h3>Ecosystem phong phú</h3>
          <p>
            Vue Router (routing), Pinia/Vuex (state management), 
            Vue CLI/Vite (build tools), và nhiều công cụ khác.
          </p>
        </div>
        
        <div class="reason-card">
          <div class="icon">💼</div>
          <h3>Cơ hội việc làm</h3>
          <p>
            Nhu cầu tuyển dụng Vue.js developer ngày càng tăng.
            Được sử dụng rộng rãi trong các dự án thực tế.
          </p>
        </div>
      </div>
    </div>

    <div class="compilation-section">
      <h2>⚙️ Vue compile sang JavaScript như thế nào?</h2>
      
      <div class="compilation-explanation">
        <p>
          Vue sử dụng một <strong>compiler</strong> để chuyển đổi template Vue (HTML với các directive) 
          thành JavaScript thuần. Quá trình này diễn ra trong lúc build hoặc runtime.
        </p>
      </div>

      <div class="compilation-demo">
        <h3>Ví dụ: Template Vue → JavaScript</h3>
        
        <div class="code-comparison">
          <div class="code-block">
            <h4>📝 Template Vue (Input)</h4>
            <pre v-pre><code>&lt;template&gt;
  &lt;div class="container"&gt;
    &lt;h1&gt;{{ title }}&lt;/h1&gt;
    &lt;button @click="increment"&gt;
      Count: {{ count }}
    &lt;/button&gt;
    &lt;p v-if="count > 0"&gt;
      Bạn đã click {{ count }} lần
    &lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from 'vue'
const title = ref('Hello Vue!')
const count = ref(0)
const increment = () => count.value++
&lt;/script&gt;</code></pre>
          </div>

          <div class="arrow">→</div>

          <div class="code-block">
            <h4>⚙️ JavaScript được compile (Output - đơn giản hóa)</h4>
            <pre><code>import { createElementVNode as _createElementVNode, 
         toDisplayString as _toDisplayString, 
         openBlock as _openBlock, 
         createElementBlock as _createElementBlock } from 'vue'

export function render(_ctx, _cache, $props, $setup) {
  return (_openBlock(),
    _createElementBlock('div', { class: 'container' }, [
      _createElementVNode('h1', null, 
        _toDisplayString($setup.title), 1),
      _createElementVNode('button', {
        onClick: $setup.increment
      }, 'Count: ' + _toDisplayString($setup.count), 1),
      ($setup.count > 0) ? 
        _createElementVNode('p', null, 
          'Bạn đã click ' + _toDisplayString($setup.count) + ' lần')
        : null
    ])
  )
}</code></pre>
          </div>
        </div>
      </div>

      <div class="compilation-steps">
        <h3>🔍 Quá trình compile diễn ra như sau:</h3>
        <ol class="steps-list">
          <li>
            <strong>Parse (Phân tích):</strong>
            <p>Vue compiler đọc template và tạo ra một AST (Abstract Syntax Tree)</p>
          </li>
          <li>
            <strong>Transform (Biến đổi):</strong>
            <p>AST được biến đổi, tối ưu hóa và xử lý các directive (v-if, v-for, v-model...)</p>
          </li>
          <li>
            <strong>Generate (Sinh code):</strong>
            <p>Tạo ra JavaScript code (render function) từ AST đã được tối ưu</p>
          </li>
          <li>
            <strong>Runtime (Chạy):</strong>
            <p>Render function được thực thi, tạo ra Virtual DOM và cập nhật DOM thật</p>
          </li>
        </ol>
      </div>

      <div class="reactive-demo">
        <h3>🎯 Ví dụ thực tế: Reactive System</h3>
        <p>Vue sử dụng Proxy để theo dõi thay đổi và tự động cập nhật UI:</p>
        
        <div class="demo-container">
          <div class="demo-box">
            <h4>Code Vue:</h4>
            <pre><code>const count = ref(0)
// Khi count thay đổi, Vue tự động cập nhật UI</code></pre>
          </div>
          
          <div class="demo-box">
            <h4>JavaScript tương đương:</h4>
            <pre><code>const count = {
  _value: 0,
  get value() {
    track(this, 'value')  // Theo dõi dependency
    return this._value
  },
  set value(newVal) {
    this._value = newVal
    trigger(this, 'value')  // Kích hoạt cập nhật
  }
}</code></pre>
          </div>
        </div>
      </div>

      <div class="build-tools">
        <h3>🛠️ Build Tools</h3>
        <div class="tools-grid">
          <div class="tool-card">
            <h4>Vite</h4>
            <p>Build tool hiện đại, nhanh chóng. Sử dụng ESM và HMR (Hot Module Replacement).</p>
          </div>
          <div class="tool-card">
            <h4>Vue CLI</h4>
            <p>Tool chính thức để tạo và quản lý dự án Vue (đang được thay thế bởi Vite).</p>
          </div>
          <div class="tool-card">
            <h4>Webpack</h4>
            <p>Module bundler phổ biến, có thể cấu hình để compile Vue templates.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="comparison-section">
      <h2>🆚 Vue vs JavaScript thuần</h2>
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tính năng</th>
              <th>JavaScript thuần</th>
              <th>Vue.js</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Reactive Updates</strong></td>
              <td>Phải tự viết code để cập nhật DOM</td>
              <td>Tự động cập nhật khi data thay đổi</td>
            </tr>
            <tr>
              <td><strong>Template Syntax</strong></td>
              <td>Phải dùng innerHTML hoặc createElement</td>
              <td>HTML-like template với directives</td>
            </tr>
            <tr>
              <td><strong>Component System</strong></td>
              <td>Không có, phải tự xây dựng</td>
              <td>Có sẵn, dễ tái sử dụng</td>
            </tr>
            <tr>
              <td><strong>State Management</strong></td>
              <td>Phải tự quản lý state</td>
              <td>Có Pinia/Vuex hỗ trợ</td>
            </tr>
            <tr>
              <td><strong>Routing</strong></td>
              <td>Phải tự implement</td>
              <td>Có Vue Router</td>
            </tr>
            <tr>
              <td><strong>Performance</strong></td>
              <td>Phụ thuộc vào cách code</td>
              <td>Virtual DOM tối ưu tự động</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="getting-started">
      <h2>🚀 Bắt đầu với Vue</h2>
      <div class="start-box">
        <h3>1. Cài đặt Vue</h3>
        <pre><code># Sử dụng Vite (khuyến nghị)
npm create vue@latest my-vue-app
cd my-vue-app
npm install
npm run dev</code></pre>
        
        <h3>2. Hoặc sử dụng CDN</h3>
        <pre v-pre><code>&lt;script src="https://unpkg.com/vue@3/dist/vue.global.js"&gt;&lt;/script&gt;
&lt;div id="app"&gt;
  {{ message }}
&lt;/div&gt;
&lt;script&gt;
  const { createApp } = Vue
  createApp({
    data() {
      return { message: 'Hello Vue!' }
    }
  }).mount('#app')
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="conclusion">
      <h2>📝 Kết luận</h2>
      <div class="conclusion-box">
        <p>
          Vue.js là một framework mạnh mẽ, dễ học và hiệu quả để xây dựng ứng dụng web hiện đại. 
          Nó compile template của bạn thành JavaScript tối ưu, giúp bạn tập trung vào logic nghiệp vụ 
          thay vì phải lo về việc cập nhật DOM thủ công.
        </p>
        <p>
          <strong>Hãy bắt đầu học Vue ngay hôm nay!</strong> 🎉
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Trang giới thiệu về Vue.js
</script>

<style scoped>
.introduction-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 2rem;
  text-align: center;
}

h2 {
  color: #2c3e50;
  margin-top: 3rem;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.intro-section {
  margin-bottom: 3rem;
}

.definition-box {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.definition-box h2 {
  color: white;
  border: none;
  margin-top: 0;
}

.definition-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.why-section {
  margin-bottom: 3rem;
}

.reasons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.reason-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  transition: transform 0.3s, box-shadow 0.3s;
}

.reason-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.reason-card .icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.reason-card h3 {
  color: #42b983;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.reason-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.compilation-section {
  margin-bottom: 3rem;
}

.compilation-explanation {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.compilation-explanation p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 0;
}

.compilation-demo {
  margin-bottom: 2rem;
}

.code-comparison {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  align-items: start;
  margin-top: 1.5rem;
}

.code-block {
  background: #2d2d2d;
  border-radius: 8px;
  overflow: hidden;
}

.code-block h4 {
  background: #1e1e1e;
  color: #fff;
  margin: 0;
  padding: 1rem;
  font-size: 1rem;
}

.code-block pre {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
}

.code-block code {
  color: #a9b7c6;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.arrow {
  font-size: 2rem;
  color: #42b983;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 2rem;
}

.compilation-steps {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 2rem;
}

.steps-list {
  list-style: none;
  padding: 0;
  counter-reset: step-counter;
}

.steps-list li {
  counter-increment: step-counter;
  margin: 1.5rem 0;
  padding-left: 3rem;
  position: relative;
}

.steps-list li::before {
  content: counter(step-counter);
  position: absolute;
  left: 0;
  top: 0;
  background: #42b983;
  color: white;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.steps-list li strong {
  color: #2c3e50;
  display: block;
  margin-bottom: 0.5rem;
}

.steps-list li p {
  color: #666;
  margin: 0;
  line-height: 1.6;
}

.reactive-demo {
  margin-top: 2rem;
}

.demo-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.demo-box {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 8px;
}

.demo-box h4 {
  margin-top: 0;
  color: #2c3e50;
}

.demo-box pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
}

.demo-box code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.build-tools {
  margin-top: 2rem;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.tool-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.tool-card h4 {
  color: #42b983;
  margin-top: 0;
}

.tool-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.comparison-section {
  margin-bottom: 3rem;
}

.comparison-table {
  overflow-x: auto;
  margin-top: 1.5rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

thead {
  background: #42b983;
  color: white;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

tbody tr:hover {
  background: #f5f5f5;
}

tbody tr:last-child td {
  border-bottom: none;
}

.getting-started {
  margin-bottom: 3rem;
}

.start-box {
  background: #f5f5f5;
  padding: 2rem;
  border-radius: 8px;
  margin-top: 1.5rem;
}

.start-box h3 {
  color: #2c3e50;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

.start-box h3:first-child {
  margin-top: 0;
}

.start-box pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
}

.start-box code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.conclusion {
  margin-bottom: 2rem;
}

.conclusion-box {
  background: linear-gradient(135deg, #42b983 0%, #35a372 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.conclusion-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.conclusion-box strong {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .code-comparison {
    grid-template-columns: 1fr;
  }
  
  .arrow {
    transform: rotate(90deg);
    padding: 1rem 0;
  }
  
  .demo-container {
    grid-template-columns: 1fr;
  }
}
</style>

