<template>
  <div class="modern-counter">
    <label v-if="label">{{ label }}</label>
    <div class="counter-controls">
      <button @click="decrement" class="btn-decrement">-</button>
      <input 
        type="number" 
        v-model.number="model"
        :min="props.min"
        :max="props.max"
        class="counter-input"
      />
      <button @click="increment" class="btn-increment">+</button>
    </div>
    <p v-if="showInfo" class="counter-info">
      Giá trị: {{ model }} (Min: {{ props.min }}, Max: {{ props.max }})
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'

const props = withDefaults(defineProps<{
  label?: string
  min?: number
  max?: number
  showInfo?: boolean
}>(), {
  min: 0,
  max: 100
})

// defineModel với default (không thể dùng props trong validator)
const model = defineModel<number>({
  default: 0
})

// Xử lý validation sau khi defineModel
watch(model, (newValue) => {
  if (newValue < props.min) {
    model.value = props.min
  } else if (newValue > props.max) {
    model.value = props.max
  }
}, { immediate: true })

const increment = () => {
  if (model.value < props.max) {
    model.value++
  }
}

const decrement = () => {
  if (model.value > props.min) {
    model.value--
  }
}
</script>

<style scoped>
.modern-counter {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.modern-counter label {
  font-weight: bold;
  color: #333;
}

.counter-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-decrement,
.btn-increment {
  width: 40px;
  height: 40px;
  border: 2px solid #42b983;
  background: white;
  color: #42b983;
  border-radius: 4px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-decrement:hover,
.btn-increment:hover {
  background: #42b983;
  color: white;
}

.counter-input {
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  text-align: center;
  max-width: 100px;
}

.counter-input:focus {
  outline: none;
  border-color: #42b983;
}

.counter-info {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}
</style>

