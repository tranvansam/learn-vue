<template>
  <div class="props-demo-basic">
    <h4>Basic Props Demo</h4>
    <p><strong>Name:</strong> {{ name }}</p>
    <p><strong>Age:</strong> {{ age }}</p>
    <p><strong>Email:</strong> {{ email || 'Chưa có' }}</p>
  </div>
</template>

<script setup lang="ts">
// Cách 1: TypeScript interface (khuyến nghị)
interface Props {
  name: string
  age: number
  email?: string  // Optional prop
}

const props = defineProps<Props>()
</script>

<style scoped>
.props-demo-basic {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  border-left: 4px solid #42b983;
}
</style>

