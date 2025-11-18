<template>
  <div class="demo-page">
    <h3>👤 User Profile</h3>
    <p>User ID từ route params: <strong>{{ userId }}</strong></p>
    <p class="note">💡 Thử thay đổi ID trong URL hoặc input ở trên!</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = computed(() => route.params.id)
const api = () => {}
api()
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

