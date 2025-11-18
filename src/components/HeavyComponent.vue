<template>
  <div class="heavy-component">
    <h3>🔄 Heavy Component đã được tải</h3>
    <p>Component này được load bất đồng bộ (Async Component)</p>
    <div class="content">
      <p><strong>Thời gian tải:</strong> {{ loadTime }}</p>
      <p><strong>Message:</strong> {{ message }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = defineProps<{
  message?: string
}>()

const loadTime = ref('Đang tải...')

onMounted(() => {
  // Giả lập thời gian tải component
  setTimeout(() => {
    loadTime.value = new Date().toLocaleTimeString()
  }, 500)
})
</script>

<style scoped>
.heavy-component {
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.heavy-component h3 {
  margin-top: 0;
  color: white;
}

.content {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.content p {
  margin: 0.5rem 0;
}
</style>

