<template>
  <div class="directives-view">
    <h1>📋 Học về Vue Directives (Chỉ thị)</h1>
    <p class="description">
      Directives là các thuộc tính đặc biệt với tiền tố <code>v-</code> để áp dụng hành vi phản ứng lên DOM.
    </p>

    <!-- v-if, v-else-if, v-else -->
    <div class="example-section">
      <h2>1. v-if, v-else-if, v-else</h2>
      <p class="section-desc">Điều kiện hiển thị element (thêm/xóa khỏi DOM)</p>
      <div class="demo-container">
        <div class="control-panel">
          <label>
            Chọn điểm số:
            <input v-model.number="score" type="number" min="0" max="100" />
          </label>
        </div>
        <div class="result-box">
          <p v-if="score >= 90" class="excellent">Xuất sắc! 🎉</p>
          <p v-else-if="score >= 70" class="good">Tốt! 👍</p>
          <p v-else-if="score >= 50" class="average">Trung bình 📚</p>
          <p v-else class="poor">Cần cố gắng thêm 💪</p>
        </div>
      </div>
    </div>

    <!-- v-show -->
    <div class="example-section">
      <h2>2. v-show</h2>
      <p class="section-desc">Hiển thị/ẩn element bằng CSS display (giữ element trong DOM)</p>
      <div class="demo-container">
        <button @click="showMessage = !showMessage" class="toggle-btn">
          {{ showMessage ? 'Ẩn' : 'Hiện' }} thông báo
        </button>
        <div v-show="showMessage" class="message-box">
          Đây là thông báo được hiển thị bằng v-show!
        </div>
      </div>
    </div>

    <!-- v-for -->
    <div class="example-section">
      <h2>3. v-for</h2>
      <p class="section-desc">Lặp qua mảng hoặc object để render danh sách</p>
      <div class="demo-container">
        <div class="control-panel">
          <input 
            v-model="newItem" 
            @keyup.enter="addItem"
            type="text" 
            placeholder="Nhập item và nhấn Enter"
            class="input-field"
          />
          <button @click="addItem" class="add-btn">Thêm</button>
        </div>
        <ul class="item-list">
          <li v-for="(item, index) in items" :key="item.id" class="item">
            <span>{{ index + 1 }}. {{ item.name }}</span>
            <button @click="removeItem(item.id)" class="remove-btn">Xóa</button>
          </li>
        </ul>
        <p v-if="items.length === 0" class="empty-message">Danh sách trống</p>
      </div>
    </div>

    <!-- v-model -->
    <div class="example-section">
      <h2>4. v-model</h2>
      <p class="section-desc">Two-way data binding cho form inputs</p>
      <div class="demo-container">
        <div class="form-group">
          <label>Text Input:</label>
          <input v-model="formData.name" type="text" placeholder="Nhập tên" />
          <p class="output">Giá trị: <strong>{{ formData.name }}</strong></p>
        </div>
        <div class="form-group">
          <label>Checkbox:</label>
          <label>
            <input v-model="formData.agree" type="checkbox" />
            Tôi đồng ý với điều khoản
          </label>
          <p class="output">Giá trị: <strong>{{ formData.agree }}</strong></p>
        </div>
        <div class="form-group">
          <label>Radio:</label>
          <label>
            <input v-model="formData.gender" type="radio" value="male" />
            Nam
          </label>
          <label>
            <input v-model="formData.gender" type="radio" value="female" />
            Nữ
          </label>
          <p class="output">Giá trị: <strong>{{ formData.gender }}</strong></p>
        </div>
        <div class="form-group">
          <label>Select:</label>
          <select v-model="formData.country">
            <option value="">Chọn quốc gia</option>
            <option value="vn">Việt Nam</option>
            <option value="us">Mỹ</option>
            <option value="jp">Nhật Bản</option>
          </select>
          <p class="output">Giá trị: <strong>{{ formData.country }}</strong></p>
        </div>
        <div class="form-group">
          <label>Textarea:</label>
          <textarea v-model="formData.message" placeholder="Nhập tin nhắn"></textarea>
          <p class="output">Số ký tự: <strong>{{ formData.message.length }}</strong></p>
        </div>
      </div>
    </div>

    <!-- v-bind -->
    <div class="example-section">
      <h2>5. v-bind (hoặc :)</h2>
      <p class="section-desc">Ràng buộc thuộc tính HTML với dữ liệu</p>
      <div class="demo-container">
        <div class="control-panel">
          <label>
            URL hình ảnh:
            <input v-model="imageUrl" type="text" placeholder="Nhập URL" />
          </label>
          <label>
            Màu nền:
            <input v-model="bgColor" type="color" />
          </label>
        </div>
        <div 
          :style="{ backgroundColor: bgColor }" 
          :class="{ 'has-image': imageUrl }"
          class="bind-demo-box"
        >
          <img v-if="imageUrl" :src="imageUrl" :alt="'Image: ' + imageUrl" class="demo-image" />
          <p v-else>Nhập URL hình ảnh để xem</p>
          <p>Màu nền: <code>{{ bgColor }}</code></p>
        </div>
      </div>
    </div>

    <!-- v-on -->
    <div class="example-section">
      <h2>6. v-on (hoặc @)</h2>
      <p class="section-desc">Lắng nghe sự kiện DOM</p>
      <div class="demo-container">
        <div class="event-buttons">
          <button @click="handleClick" class="event-btn">Click me</button>
          <button @dblclick="handleDoubleClick" class="event-btn">Double Click</button>
          <button @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave" class="event-btn">
            Hover me
          </button>
        </div>
        <div class="event-log">
          <h4>Sự kiện đã xảy ra:</h4>
          <ul>
            <li v-for="(event, index) in events" :key="index">{{ event }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- v-text và v-html -->
    <div class="example-section">
      <h2>7. v-text và v-html</h2>
      <p class="section-desc">v-text: hiển thị text thuần, v-html: render HTML</p>
      <div class="demo-container">
        <div class="control-panel">
          <label>
            Nhập HTML:
            <input v-model="htmlContent" type="text" placeholder="VD: <strong>Bold</strong>" />
          </label>
        </div>
        <div class="html-demo">
          <div>
            <strong>v-text:</strong>
            <p v-text="htmlContent" class="demo-text"></p>
          </div>
          <div>
            <strong>v-html:</strong>
            <p v-html="htmlContent" class="demo-html"></p>
          </div>
        </div>
        <p class="warning">⚠️ Cẩn thận với v-html: chỉ dùng với nội dung tin cậy!</p>
      </div>
    </div>

    <!-- v-once -->
    <div class="example-section">
      <h2>8. v-once</h2>
      <p class="section-desc">Chỉ render một lần, không cập nhật khi data thay đổi</p>
      <div class="demo-container">
        <div class="control-panel">
          <label>
            Nhập text:
            <input v-model="onceText" type="text" />
          </label>
        </div>
        <div class="once-demo">
          <p><strong>Bình thường:</strong> {{ onceText }}</p>
          <p><strong>v-once:</strong> <span v-once>{{ onceText }}</span></p>
          <p class="note">Thử thay đổi text ở trên - v-once sẽ giữ giá trị ban đầu!</p>
        </div>
      </div>
    </div>

    <!-- v-pre -->
    <div class="example-section">
      <h2>9. v-pre</h2>
      <p class="section-desc">Bỏ qua compilation cho element này</p>
      <div class="demo-container">
        <div class="pre-demo">
          <p><strong>Bình thường:</strong> {{ message }}</p>
          <p v-pre><strong>v-pre:</strong> {{ message }}</p>
          <p class="note">v-pre hiển thị nguyên văn {{ message }} thay vì giá trị!</p>
        </div>
      </div>
    </div>

    <!-- v-cloak -->
    <div class="example-section">
      <h2>10. v-cloak</h2>
      <p class="section-desc">Ẩn element chưa được compile (tránh flash nội dung chưa render)</p>
      <div class="demo-container">
        <div v-cloak class="cloak-demo">
          <p>Nội dung này sẽ không bị flash khi page load</p>
        </div>
        <p class="note">v-cloak thường dùng với CSS để ẩn element chưa compile</p>
      </div>
    </div>

    <!-- v-memo (Vue 3) -->
    <div class="example-section">
      <h2>11. v-memo (Vue 3)</h2>
      <p class="section-desc">Cache kết quả render, chỉ re-render khi dependencies thay đổi</p>
      <div class="demo-container">
        <div class="control-panel">
          <label>
            Name:
            <input v-model="memoData.name" type="text" />
          </label>
          <label>
            Age:
            <input v-model.number="memoData.age" type="number" />
          </label>
          <label>
            City:
            <input v-model="memoData.city" type="text" />
          </label>
        </div>
        <div class="memo-demo">
          <p v-memo="[memoData.name, memoData.age]">
            <strong>Memoized:</strong> {{ memoData.name }} - {{ memoData.age }} tuổi
            <span class="timestamp">(Render lúc: {{ new Date().toLocaleTimeString() }})</span>
          </p>
          <p>
            <strong>Normal:</strong> {{ memoData.name }} - {{ memoData.age }} - {{ memoData.city }}
            <span class="timestamp">(Render lúc: {{ new Date().toLocaleTimeString() }})</span>
          </p>
          <p class="note">Thử thay đổi City - memoized sẽ không re-render!</p>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="summary-section">
      <h2>📚 Tóm tắt các Directives</h2>
      <table class="directives-table">
        <thead>
          <tr>
            <th>Directive</th>
            <th>Mô tả</th>
            <th>Ví dụ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>v-if</code></td>
            <td>Điều kiện render (thêm/xóa DOM)</td>
            <td><code>v-if="condition"</code></td>
          </tr>
          <tr>
            <td><code>v-show</code></td>
            <td>Hiển thị/ẩn bằng CSS</td>
            <td><code>v-show="condition"</code></td>
          </tr>
          <tr>
            <td><code>v-for</code></td>
            <td>Lặp qua mảng/object</td>
            <td><code>v-for="item in items"</code></td>
          </tr>
          <tr>
            <td><code>v-model</code></td>
            <td>Two-way binding</td>
            <td><code>v-model="value"</code></td>
          </tr>
          <tr>
            <td><code>v-bind</code> / <code>:</code></td>
            <td>Ràng buộc thuộc tính</td>
            <td><code>:src="url"</code></td>
          </tr>
          <tr>
            <td><code>v-on</code> / <code>@</code></td>
            <td>Lắng nghe sự kiện</td>
            <td><code>@click="handler"</code></td>
          </tr>
          <tr>
            <td><code>v-text</code></td>
            <td>Hiển thị text</td>
            <td><code>v-text="message"</code></td>
          </tr>
          <tr>
            <td><code>v-html</code></td>
            <td>Render HTML</td>
            <td><code>v-html="html"</code></td>
          </tr>
          <tr>
            <td><code>v-once</code></td>
            <td>Render một lần</td>
            <td><code>v-once</code></td>
          </tr>
          <tr>
            <td><code>v-pre</code></td>
            <td>Bỏ qua compilation</td>
            <td><code>v-pre</code></td>
          </tr>
          <tr>
            <td><code>v-cloak</code></td>
            <td>Ẩn khi chưa compile</td>
            <td><code>v-cloak</code></td>
          </tr>
          <tr>
            <td><code>v-memo</code></td>
            <td>Cache render (Vue 3)</td>
            <td><code>v-memo="[dep1, dep2]"</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

// v-if example
const score = ref(75)

// v-show example
const showMessage = ref(true)

// v-for example
const newItem = ref('')
const items = ref([
  { id: 1, name: 'Học Vue.js' },
  { id: 2, name: 'Làm bài tập' },
  { id: 3, name: 'Thực hành' }
])

const addItem = () => {
  if (newItem.value.trim()) {
    items.value.push({
      id: Date.now(),
      name: newItem.value.trim()
    })
    newItem.value = ''
  }
}

const removeItem = (id: number) => {
  items.value = items.value.filter(item => item.id !== id)
}

// v-model example
const formData = reactive({
  name: '',
  agree: false,
  gender: '',
  country: '',
  message: ''
})

// v-bind example
const imageUrl = ref('')
const bgColor = ref('#e3f2fd')

// v-on example
const events = ref<string[]>([])

const handleClick = () => {
  events.value.push(`[${new Date().toLocaleTimeString()}] Click event`)
}

const handleDoubleClick = () => {
  events.value.push(`[${new Date().toLocaleTimeString()}] Double click event`)
}

const handleMouseEnter = () => {
  events.value.push(`[${new Date().toLocaleTimeString()}] Mouse enter`)
}

const handleMouseLeave = () => {
  events.value.push(`[${new Date().toLocaleTimeString()}] Mouse leave`)
}

// v-text và v-html example
const htmlContent = ref('<strong>Bold text</strong> và <em>italic</em>')

// v-once example
const onceText = ref('Giá trị ban đầu')

// v-pre example
const message = ref('Hello Vue!')

// v-memo example
const memoData = reactive({
  name: 'Nguyễn Văn A',
  age: 25,
  city: 'Hà Nội'
})
</script>

<style scoped>
.directives-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
}

.description code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e83e8c;
  font-family: 'Courier New', monospace;
}

.example-section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.example-section h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.section-desc {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  font-style: italic;
}

.demo-container {
  background: white;
  padding: 1.5rem;
  border-radius: 4px;
}

.control-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
}

.control-panel label {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.control-panel input,
.control-panel select,
.control-panel textarea {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.control-panel textarea {
  min-height: 80px;
  resize: vertical;
}

.result-box p {
  padding: 1rem;
  border-radius: 4px;
  font-weight: bold;
  margin: 0.5rem 0;
}

.excellent {
  background: #c8e6c9;
  color: #2e7d32;
}

.good {
  background: #b3e5fc;
  color: #0277bd;
}

.average {
  background: #fff9c4;
  color: #f57f17;
}

.poor {
  background: #ffcdd2;
  color: #c62828;
}

.toggle-btn {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.toggle-btn:hover {
  background: #35a372;
}

.message-box {
  margin-top: 1rem;
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 4px;
  border-left: 4px solid #4CAF50;
}

.input-field {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.item-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  margin: 0.5rem 0;
  background: #f5f5f5;
  border-radius: 4px;
}

.remove-btn {
  padding: 0.5rem 1rem;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.empty-message {
  text-align: center;
  color: #999;
  font-style: italic;
  padding: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 4px;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.output {
  margin-top: 0.5rem;
  color: #666;
}

.bind-demo-box {
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.demo-image {
  max-width: 100%;
  max-height: 200px;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.event-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.event-btn {
  padding: 0.75rem 1.5rem;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.event-btn:hover {
  background: #1976D2;
}

.event-log {
  margin-top: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  max-height: 200px;
  overflow-y: auto;
}

.event-log ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.event-log li {
  padding: 0.5rem;
  margin: 0.25rem 0;
  background: white;
  border-radius: 4px;
}

.html-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.demo-text,
.demo-html {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  min-height: 60px;
}

.warning {
  background: #fff3cd;
  padding: 0.75rem;
  border-radius: 4px;
  color: #856404;
  margin-top: 1rem;
}

.once-demo,
.pre-demo,
.cloak-demo,
.memo-demo {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.note {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
  margin-top: 0.5rem;
}

.timestamp {
  font-size: 0.8rem;
  color: #999;
  font-style: italic;
}

[v-cloak] {
  display: none;
}

.summary-section {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.summary-section h2 {
  margin-top: 0;
  color: #2c3e50;
}

.directives-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 4px;
  overflow: hidden;
}

.directives-table th,
.directives-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.directives-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.directives-table tr:hover {
  background: #f5f5f5;
}

.directives-table code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}
</style>

