<template>
  <div class="modern-checkbox">
    <label>
      <input 
        type="checkbox" 
        v-model="model"
        class="checkbox-input"
      />
      <span v-if="label">{{ label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
// Sử dụng defineModel - Vue 3.3+
const model = defineModel<boolean>({
  default: false
})

defineProps<{
  label?: string
}>()
</script>

<style scoped>
.modern-checkbox label {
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

