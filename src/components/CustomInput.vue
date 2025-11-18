<template>
  <div class="custom-input">
    <label v-if="label">{{ label }}</label>
    <input 
      :value="modelValue" 
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)" 
      :placeholder="placeholder"
      class="input-field"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
  label?: string
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped>
.custom-input {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.custom-input label {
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

