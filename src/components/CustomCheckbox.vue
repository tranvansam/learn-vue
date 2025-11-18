<template>
  <div class="custom-checkbox">
    <label>
      <input 
        type="checkbox" 
        :checked="modelValue" 
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)" 
        class="checkbox-input"
      />
      <span v-if="label">{{ label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean
  label?: string
}>()

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<style scoped>
.custom-checkbox label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-weight: 500;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}
</style>

