<template>
  <div class="modern-textarea">
    <label v-if="label">{{ label }}</label>
    <textarea 
      v-model="model"
      :placeholder="placeholder"
      :rows="rows"
      class="textarea-field"
    ></textarea>
    <div v-if="showCharCount" class="char-count">
      {{ model.length }} / {{ props.maxLength || '∞' }} ký tự
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'

// defineModel với default
const model = defineModel<string>({
  default: ''
})

const props = defineProps<{
  label?: string
  placeholder?: string
  rows?: number
  maxLength?: number
  showCharCount?: boolean
}>()

// Xử lý logic khi model thay đổi
watch(model, (newVal) => {
  if (props.maxLength && newVal.length > props.maxLength) {
    model.value = newVal.slice(0, props.maxLength)
  }
})
</script>

<style scoped>
.modern-textarea {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.modern-textarea label {
  font-weight: bold;
  color: #333;
}

.textarea-field {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s;
}

.textarea-field:focus {
  outline: none;
  border-color: #42b983;
}

.char-count {
  font-size: 0.85rem;
  color: #666;
  text-align: right;
}
</style>

