<template>
  <div class="emit-demo-basic">
    <h4>Basic Emit Demo</h4>
    <button @click="handleClick" class="demo-btn">
      Click để emit event
    </button>
    <p v-if="lastEmitted">Last emitted: {{ lastEmitted }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Định nghĩa emits với TypeScript
const emit = defineEmits<{
  click: []
  customEvent: [message: string]
}>()

const lastEmitted = ref<string>('')

const handleClick = () => {
  emit('click')
  emit('customEvent', 'Hello from child!')
  lastEmitted.value = new Date().toLocaleTimeString()
}
</script>

<style scoped>
.emit-demo-basic {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  border-left: 4px solid #42b983;
}

.demo-btn {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.demo-btn:hover {
  background: #35a372;
  transform: translateY(-2px);
}
</style>

