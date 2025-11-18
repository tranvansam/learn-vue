<template>
  <div class="child-component">
    <h4>Component Con (Child)</h4>
    <div class="child-content">
      <p><strong>Theme từ Parent:</strong> {{ theme?.value ?? 'N/A' }}</p>
      <p><strong>User từ Parent:</strong> {{ user?.value?.name ?? 'N/A' }} ({{ user?.value?.email ?? 'N/A' }})</p>
      <p><strong>Language từ Parent:</strong> {{ language?.value ?? 'N/A' }}</p>
      <button @click="toggleTheme" class="btn btn-primary" :disabled="!toggleTheme">Toggle Theme (từ Child)</button>
      <button @click="changeLanguage" class="btn btn-secondary" :disabled="!changeLanguage">Change Language (từ Child)</button>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'

interface User {
  name: string
  email: string
}

// Inject values từ parent với default values
const theme = inject<Ref<'light' | 'dark'>>('theme', ref('light'))
const user = inject<Ref<User>>('user', ref({ name: 'N/A', email: 'N/A' }))
const language = inject<Ref<string>>('language', ref('N/A'))
const toggleTheme = inject<() => void>('toggleTheme', () => {})
const changeLanguage = inject<() => void>('changeLanguage', () => {})
</script>

<style scoped>
.child-component {
  padding: 1rem;
  background: #fff3e0;
  border-radius: 8px;
  border: 2px solid #ff9800;
  margin: 1rem 0;
}

.btn {
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
  margin-top: 0.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.btn-primary {
  background: #ff9800;
  color: white;
}

.btn-secondary {
  background: #666;
  color: white;
}
</style>

