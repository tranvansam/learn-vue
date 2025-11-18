<template>
  <div class="slot-card">
    <div class="card-header">
      <h3>{{ title }}</h3>
    </div>
    <div class="card-body">
      <!-- Default slot -->
      <slot></slot>
    </div>
    <div class="card-footer">
      <slot name="footer">
        <!-- Fallback content nếu không có footer slot -->
        <p class="default-footer">Footer mặc định</p>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<style scoped>
.slot-card {
  border: 2px solid #42b983;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  background: white;
}

.card-header {
  background: #42b983;
  color: white;
  padding: 0.5rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.card-header h3 {
  margin: 0;
  font-size: 1.2rem;
}

.card-body {
  padding: 1rem;
  min-height: 50px;
}

.card-footer {
  border-top: 1px solid #ddd;
  padding-top: 0.5rem;
  margin-top: 1rem;
}

.default-footer {
  color: #999;
  font-style: italic;
  font-size: 0.9rem;
  margin: 0;
}
</style>

