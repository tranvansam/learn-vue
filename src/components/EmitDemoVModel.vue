<template>
  <div class="emit-demo-vmodel">
    <h4>Emit với v-model</h4>
    <input 
      :value="modelValue"
      @input="handleInput"
      type="text"
      placeholder="Nhập text..."
      class="demo-input"
    />
    <p>Value trong component: {{ modelValue }}</p>
  </div>
</template>

<script setup lang="ts">
// Props để nhận giá trị từ cha
const props = defineProps<{
  modelValue: string
}>()

// Emit để gửi giá trị mới lên cha
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  // Emit event với tên đặc biệt 'update:modelValue'
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.emit-demo-vmodel {
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 4px;
  border-left: 4px solid #2196f3;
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
  border-color: #2196f3;
}
</style>

