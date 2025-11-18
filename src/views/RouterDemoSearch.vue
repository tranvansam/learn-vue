<template>
  <div class="demo-page">
    <h3>🔍 Search Results</h3>
    <p>Từ khóa tìm kiếm: <strong>{{ searchQuery }}</strong></p>
    <p>Trang: <strong>{{ page }}</strong></p>
    <p class="note">💡 Query parameters được lấy từ route.query!</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const searchQuery = computed(() => route.query.q || '')
const page = computed(() => route.query.page || 1)
</script>

<style scoped>
.demo-page {
  padding: 1rem;
  text-align: center;
}

.demo-page h3 {
  color: #42b983;
  margin-bottom: 0.5rem;
}

.note {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
  margin-top: 1rem;
}
</style>

