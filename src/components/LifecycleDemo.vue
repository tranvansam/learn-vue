<template>
  <div class="lifecycle-demo">
    <h3>Component Cha - Lifecycle Demo</h3>
    <div class="content">
      <p><strong>Message:</strong> {{ message }}</p>
      <p><strong>Count:</strong> {{ count }}</p>
      <p class="timestamp">Component được tạo lúc: {{ createdTime }}</p>
    </div>
    
    <div class="children-container">
      <h4>Component Con 1:</h4>
      <ChildComponent1 :name="'Child 1'" :parentCount="count" />
      
      <h4>Component Con 2:</h4>
      <ChildComponent2 :name="'Child 2'" :parentCount="count" />
    </div>

    <div class="logs">
      <h4>Lifecycle Logs (xem Console để thấy chi tiết):</h4>
      <ul>
        <li v-for="log in logs" :key="log.id" :class="log.type">
          {{ log.message }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  ref, 
  onBeforeMount, 
  onMounted, 
  onBeforeUpdate, 
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
  nextTick
} from 'vue'
import ChildComponent1 from './ChildComponent1.vue'
import ChildComponent2 from './ChildComponent2.vue'

interface Props {
  message: string
  count: number
}

const props = defineProps<Props>()

const createdTime = new Date().toLocaleTimeString()
const logs = ref<Array<{ id: number; message: string; type: string }>>([])
const isUpdating = ref(false)

const addLog = (message: string, type: string = 'info') => {
  const timestamp = new Date().toLocaleTimeString()
  const logMessage = `[${timestamp}] ${message}`
  
  // Chỉ log ra console, không push vào array trong onUpdated để tránh recursive update
  console.log(`%c${logMessage}`, getLogStyle(type))
  
  // Chỉ push vào logs nếu không phải trong quá trình update
  if (!isUpdating.value) {
    logs.value.push({
      id: Date.now() + Math.random(),
      message: logMessage,
      type
    })
  }
}

const getLogStyle = (type: string): string => {
  const styles: Record<string, string> = {
    beforeMount: 'color: #FF9800; font-weight: bold;',
    mounted: 'color: #4CAF50; font-weight: bold;',
    beforeUpdate: 'color: #2196F3; font-weight: bold;',
    updated: 'color: #9C27B0; font-weight: bold;',
    beforeUnmount: 'color: #F44336; font-weight: bold;',
    unmounted: 'color: #E91E63; font-weight: bold;',
    info: 'color: #666;'
  }
  return styles[type] ?? styles.info!
}

// Lifecycle Hooks
onBeforeMount(() => {
  addLog('🟡 [CHA] onBeforeMount: Component sắp được mount vào DOM', 'beforeMount')
  console.log('📦 [CHA] Props nhận được:', props)
})

onMounted(() => {
  addLog('🟢 [CHA] onMounted: Component đã được mount vào DOM', 'mounted')
  console.log('✅ [CHA] Component đã sẵn sàng! Có thể truy cập DOM elements')
})

onBeforeUpdate(() => {
  console.log('🔵 [CHA] onBeforeUpdate: Component sắp được cập nhật')
  console.log('📝 [CHA] Dữ liệu cũ:', { message: props.message, count: props.count })
  // Không log vào array ở đây để tránh recursive update
})

onUpdated(async () => {
  // Sử dụng nextTick và flag để tránh recursive update
  isUpdating.value = true
  await nextTick()
  
  console.log('🟣 [CHA] onUpdated: Component đã được cập nhật')
  console.log('✨ [CHA] Dữ liệu mới:', { message: props.message, count: props.count })
  
  // Chỉ log ra console, không mutate reactive state
  isUpdating.value = false
})

onBeforeUnmount(() => {
  addLog('🔴 [CHA] onBeforeUnmount: Component sắp bị unmount', 'beforeUnmount')
  console.log('👋 [CHA] Component sắp bị gỡ khỏi DOM. Đây là lúc để cleanup!')
})

onUnmounted(() => {
  addLog('💔 [CHA] onUnmounted: Component đã bị unmount', 'unmounted')
  console.log('🗑️ [CHA] Component đã bị destroy. Cleanup hoàn tất!')
})
</script>

<style scoped>
.lifecycle-demo {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid #42b983;
}

.lifecycle-demo h3 {
  margin-top: 0;
  color: #42b983;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.content {
  margin: 1rem 0;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.content p {
  margin: 0.5rem 0;
}

.timestamp {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
}

.children-container {
  margin: 1.5rem 0;
  padding: 1rem;
  background: #f0f8ff;
  border-radius: 4px;
  border: 1px dashed #42b983;
}

.children-container h4 {
  margin: 1rem 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1rem;
}

.logs {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.logs h4 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1rem;
}

.logs ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
  max-height: 200px;
  overflow-y: auto;
}

.logs li {
  padding: 0.5rem;
  margin: 0.25rem 0;
  border-radius: 4px;
  font-size: 0.9rem;
  font-family: 'Courier New', monospace;
}

.logs li.beforeMount {
  background: #fff3e0;
  border-left: 3px solid #FF9800;
}

.logs li.mounted {
  background: #e8f5e9;
  border-left: 3px solid #4CAF50;
}

.logs li.beforeUpdate {
  background: #e3f2fd;
  border-left: 3px solid #2196F3;
}

.logs li.updated {
  background: #f3e5f5;
  border-left: 3px solid #9C27B0;
}

.logs li.beforeUnmount {
  background: #ffebee;
  border-left: 3px solid #F44336;
}

.logs li.unmounted {
  background: #fce4ec;
  border-left: 3px solid #E91E63;
}
</style>
