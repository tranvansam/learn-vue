<template>
  <div class="emit-demo-validation">
    <h4>Emit với Validation</h4>
    <input 
      v-model="localValue"
      type="number"
      placeholder="Nhập số (0-100)"
      min="0"
      max="100"
      class="demo-input"
    />
    <p v-if="error" class="error">{{ error }}</p>
    <p v-else class="success">Giá trị hợp lệ: {{ localValue }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
  'validation-error': [message: string]
  'validation-success': []
}>()

const localValue = ref(props.modelValue)
const error = ref<string>('')

watch(localValue, (newValue) => {
  if (newValue < 0 || newValue > 100) {
    error.value = 'Giá trị phải từ 0 đến 100'
    emit('validation-error', error.value)
  } else {
    error.value = ''
    emit('update:modelValue', newValue)
    emit('validation-success')
  }
})
</script>

<style scoped>
.emit-demo-validation {
  padding: 1rem;
  background: #fee;
  border-radius: 4px;
  border-left: 4px solid #e74c3c;
}

.demo-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  margin-top: 0.5rem;
}

.demo-input:focus {
  outline: none;
  border-color: #e74c3c;
}

.error {
  color: #e74c3c;
  font-weight: bold;
  margin-top: 0.5rem;
}

.success {
  color: #2ecc71;
  font-weight: bold;
  margin-top: 0.5rem;
}
</style>

