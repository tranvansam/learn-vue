<template>
  <div class="grandchild-component">
    <h5>Component Cháu (Grandchild)</h5>
    <div class="grandchild-content">
      <p><strong>Theme từ Parent:</strong> {{ theme?.value ?? 'N/A' }}</p>
      <p><strong>User từ Parent:</strong> {{ user?.value?.name ?? 'N/A' }} ({{ user?.value?.email ?? 'N/A' }})</p>
      <p><strong>Language từ Parent:</strong> {{ language?.value ?? 'N/A' }}</p>
      <button @click="toggleTheme" class="btn btn-primary" :disabled="!toggleTheme">Toggle Theme (từ Grandchild)</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'

interface User {
  name: string
  email: string
}

// Inject từ ancestor (có thể là parent hoặc grandparent) với default values
const theme = inject<Ref<'light' | 'dark'>>('theme', ref('light'))
const user = inject<Ref<User>>('user', ref({ name: 'N/A', email: 'N/A' }))
const language = inject<Ref<string>>('language', ref('N/A'))
const toggleTheme = inject<() => void>('toggleTheme', () => {})
</script>

<style scoped>
.grandchild-component {
  padding: 0.75rem;
  background: #f3e5f5;
  border-radius: 8px;
  border: 2px solid #9c27b0;
  margin: 1rem 0;
}

.btn {
  padding: 0.5rem 1rem;
  margin-top: 0.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  background: #9c27b0;
  color: white;
}
</style>

