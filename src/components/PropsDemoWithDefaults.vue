<template>
  <div class="props-demo-defaults">
    <h4>Props với Default Values</h4>
    <p><strong>Title:</strong> {{ title }}</p>
    <p><strong>Count:</strong> {{ count }}</p>
    <p><strong>Is Active:</strong> {{ isActive ? 'Có' : 'Không' }}</p>
    <p><strong>Tags:</strong> {{ tags.join(', ') }}</p>
  </div>
</template>

<script setup lang="ts">
// Sử dụng withDefaults để set default values
const props = withDefaults(defineProps<{
  title?: string
  count?: number
  isActive?: boolean
  tags?: string[]
}>(), {
  title: 'Tiêu đề mặc định',
  count: 0,
  isActive: false,
  tags: () => []  // Array/Object phải dùng factory function
})
</script>

<style scoped>
.props-demo-defaults {
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 4px;
  border-left: 4px solid #2196f3;
}
</style>

