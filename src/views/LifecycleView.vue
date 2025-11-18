<template>
  <div class="lifecycle-view">
    <h1>🔄 Học về Lifecycle Hooks</h1>
    <p class="description">
      Lifecycle hooks là các hàm được gọi tại các thời điểm khác nhau trong vòng đời của component Vue.
      Mở Console (F12) để xem các log!
    </p>

    <div class="console-info">
      <p>💡 <strong>Mẹo:</strong> Mở Developer Tools (F12) và xem tab Console để theo dõi các lifecycle hooks</p>
    </div>

    <div class="example-section">
      <h2>Ví dụ 1: Code ngoài setup = created hook</h2>
      <div class="demo-container">
        <CreatedDemo />
        <p class="note">💡 Mở Console (F12) để xem thứ tự chạy của code!</p>
      </div>
    </div>

    <div class="example-section">
      <h2>Ví dụ 2: Component với tất cả Lifecycle Hooks (Cha + 2 Con)</h2>
      <div class="demo-container">
        <button @click="toggleComponent" class="toggle-btn">
          {{ showComponent ? 'Ẩn' : 'Hiện' }} Component
        </button>
        <button @click="updateData" class="update-btn" :disabled="!showComponent">
          Cập nhật dữ liệu
        </button>
        <LifecycleDemo v-if="showComponent" :message="message" :count="count" />
      </div>
    </div>

    <div class="lifecycle-list">
      <h2>Danh sách Lifecycle Hooks trong Vue 3 (Composition API)</h2>
      <div class="hooks-grid">
        <div class="hook-card" v-for="hook in hooks" :key="hook.name">
          <h3>{{ hook.name }}</h3>
          <p class="hook-description">{{ hook.description }}</p>
          <div class="hook-timing">
            <strong>Thời điểm:</strong> {{ hook.timing }}
          </div>
        </div>
      </div>
    </div>

    <div class="code-explanation">
      <h3>💡 Giải thích:</h3>
      <ul>
        <li><strong>onBeforeMount</strong>: Chạy trước khi component được mount vào DOM</li>
        <li><strong>onMounted</strong>: Chạy sau khi component đã được mount vào DOM</li>
        <li><strong>onBeforeUpdate</strong>: Chạy trước khi component được cập nhật</li>
        <li><strong>onUpdated</strong>: Chạy sau khi component đã được cập nhật</li>
        <li><strong>onBeforeUnmount</strong>: Chạy trước khi component bị unmount</li>
        <li><strong>onUnmounted</strong>: Chạy sau khi component đã bị unmount</li>
        <li><strong>onActivated</strong>: Chạy khi component được kích hoạt (keep-alive)</li>
        <li><strong>onDeactivated</strong>: Chạy khi component bị vô hiệu hóa (keep-alive)</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import LifecycleDemo from '../components/LifecycleDemo.vue'
import CreatedDemo from '../components/CreatedDemo.vue'

const showComponent = ref(true)
const message = ref('Xin chào từ Lifecycle Demo!')
const count = ref(0)

const toggleComponent = () => {
  showComponent.value = !showComponent.value
  console.log('🔄 Toggle component:', showComponent.value ? 'Hiện' : 'Ẩn')
}

const updateData = () => {
  count.value++
  message.value = `Cập nhật lần ${count.value}`
  console.log('📝 Cập nhật dữ liệu:', { count: count.value, message: message.value })
}

const hooks = [
  {
    name: 'onBeforeMount',
    description: 'Chạy trước khi component được gắn vào DOM',
    timing: 'Trước khi render lần đầu'
  },
  {
    name: 'onMounted',
    description: 'Chạy sau khi component đã được gắn vào DOM',
    timing: 'Sau khi render lần đầu'
  },
  {
    name: 'onBeforeUpdate',
    description: 'Chạy trước khi component được cập nhật',
    timing: 'Khi reactive data thay đổi, trước khi re-render'
  },
  {
    name: 'onUpdated',
    description: 'Chạy sau khi component đã được cập nhật',
    timing: 'Sau khi DOM đã được cập nhật'
  },
  {
    name: 'onBeforeUnmount',
    description: 'Chạy trước khi component bị gỡ khỏi DOM',
    timing: 'Trước khi component bị destroy'
  },
  {
    name: 'onUnmounted',
    description: 'Chạy sau khi component đã bị gỡ khỏi DOM',
    timing: 'Sau khi component đã bị destroy'
  },
  {
    name: 'onActivated',
    description: 'Chạy khi component được kích hoạt (keep-alive)',
    timing: 'Khi component được cache và hiển thị lại'
  },
  {
    name: 'onDeactivated',
    description: 'Chạy khi component bị vô hiệu hóa (keep-alive)',
    timing: 'Khi component được cache và ẩn đi'
  }
]
</script>

<style scoped>
.lifecycle-view {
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
  margin-bottom: 1rem;
}

.console-info {
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 2rem;
}

.console-info p {
  margin: 0;
  color: #856404;
}

.example-section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.example-section h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.demo-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.note {
  background: #e3f2fd;
  padding: 0.75rem;
  border-radius: 4px;
  margin: 0.5rem 0;
  color: #1976D2;
  font-size: 0.9rem;
}

.toggle-btn,
.update-btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.toggle-btn {
  background: #42b983;
  color: white;
}

.toggle-btn:hover {
  background: #35a372;
}

.update-btn {
  background: #2196F3;
  color: white;
}

.update-btn:hover:not(:disabled) {
  background: #1976D2;
}

.update-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.lifecycle-list {
  margin-bottom: 2rem;
}

.lifecycle-list h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
}

.hooks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.hook-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.hook-card h3 {
  margin-top: 0;
  color: #42b983;
  font-family: 'Courier New', monospace;
}

.hook-description {
  color: #666;
  margin: 0.5rem 0;
  line-height: 1.6;
}

.hook-timing {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  color: #999;
  font-size: 0.9rem;
}

.code-explanation {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.code-explanation h3 {
  margin-top: 0;
  color: #2c3e50;
}

.code-explanation ul {
  line-height: 1.8;
}

.code-explanation strong {
  color: #2c3e50;
}
</style>

