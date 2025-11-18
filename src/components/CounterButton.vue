<template>
  <div class="counter-buttons">
    <button @click="decrement" class="btn btn-decrement">- Giảm</button>
    <button @click="increment" class="btn btn-increment">+ Tăng</button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  increment: []
  decrement: []
}>()

const increment = () => {
  emit('increment')
}

const decrement = () => {
  emit('decrement')
}
</script>

<style scoped>
.counter-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-increment {
  background: #42b983;
  color: white;
}

.btn-increment:hover {
  background: #35a372;
}

.btn-decrement {
  background: #f44336;
  color: white;
}

.btn-decrement:hover {
  background: #d32f2f;
}
</style>

