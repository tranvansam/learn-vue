<template>
  <div class="modern-input">
    <label v-if="label">{{ label }}</label>
    <input 
      v-model="model" 
      :placeholder="placeholder"
      class="input-field"
    />
  </div>
</template>

<script setup lang="ts">
// Sử dụng defineModel - Vue 3.3+
const model = defineModel<string>({
  required: true
})

defineProps<{
  label?: string
  placeholder?: string
}>()
</script>

<style scoped>
.modern-input {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.modern-input label {
  font-weight: bold;
  color: #333;
}

.input-field {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.input-field:focus {
  outline: none;
  border-color: #42b983;
}
</style>

