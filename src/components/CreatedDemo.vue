<template>
  <div class="created-demo">
    <h3>Ví dụ: Code ngoài setup = created</h3>
    <div class="content">
      <p><strong>Giá trị khởi tạo:</strong> {{ initialValue }}</p>
      <p><strong>Thời gian tạo:</strong> {{ createdTime }}</p>
      <p><strong>Dữ liệu đã xử lý:</strong> {{ processedData }}</p>
      <p><strong>Counter:</strong> {{ counter }}</p>
      <button @click="counter++">Tăng Counter</button>
    </div>
    
    <div class="explanation">
      <h4>📝 Giải thích:</h4>
      <ul>
        <li>Code ở <strong>top-level</strong> (ngoài các hàm) chạy khi component được <strong>khởi tạo</strong></li>
        <li>Tương đương với <code>created()</code> trong Options API</li>
        <li>Chạy <strong>trước</strong> <code>onBeforeMount</code></li>
        <li>Chạy <strong>một lần duy nhất</strong> khi component được tạo</li>
        <li>Không thể truy cập DOM ở đây (DOM chưa được tạo)</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeMount, onMounted } from 'vue'

// ============================================
// CODE NGOÀI SETUP = CREATED HOOK
// ============================================
// Tất cả code này chạy khi component được khởi tạo
// Tương đương với created() trong Options API

console.log('🚀 [1] Code ngoài setup - Chạy đầu tiên (giống created)')

// Khởi tạo dữ liệu
const initialValue = ref(100)
const createdTime = new Date().toLocaleTimeString()

console.log('📦 [2] Đã khởi tạo initialValue:', initialValue.value)
console.log('⏰ [3] Thời gian tạo:', createdTime)

// Xử lý dữ liệu ngay khi component được tạo
const processedData = ref(initialValue.value * 2)
console.log('🔄 [4] Đã xử lý dữ liệu:', processedData.value)

// Gọi API giả lập (async)
const fetchData = async () => {
  console.log('🌐 [5] Bắt đầu fetch data (giả lập)')
  // Giả lập API call
  await new Promise(resolve => setTimeout(resolve, 100))
  console.log('✅ [6] Fetch data hoàn tất')
  return { data: 'Data from API' }
}

// Gọi async function ngay khi component được tạo
fetchData().then(result => {
  console.log('📥 [7] Nhận kết quả:', result)
})

// Khởi tạo counter
const counter = ref(0)
console.log('🔢 [8] Đã khởi tạo counter:', counter.value)

// ============================================
// LIFECYCLE HOOKS
// ============================================

onBeforeMount(() => {
  console.log('🟡 [9] onBeforeMount - Chạy SAU code ngoài setup')
  console.log('   → Lúc này component sắp được mount vào DOM')
})

onMounted(() => {
  console.log('🟢 [10] onMounted - Component đã mount vào DOM')
  console.log('   → Lúc này có thể truy cập DOM elements')
})
</script>

<style scoped>
.created-demo {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid #FF9800;
}

.created-demo h3 {
  margin-top: 0;
  color: #FF9800;
  border-bottom: 2px solid #FF9800;
  padding-bottom: 0.5rem;
}

.content {
  margin: 1rem 0;
  padding: 1rem;
  background: #fff3e0;
  border-radius: 4px;
}

.content p {
  margin: 0.5rem 0;
}

.content button {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  background: #FF9800;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.content button:hover {
  background: #F57C00;
}

.explanation {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  border-left: 4px solid #FF9800;
}

.explanation h4 {
  margin-top: 0;
  color: #2c3e50;
}

.explanation ul {
  line-height: 1.8;
  margin: 0.5rem 0;
}

.explanation code {
  background: #fff;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}
</style>

