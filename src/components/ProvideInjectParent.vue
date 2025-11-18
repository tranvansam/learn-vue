<template>
  <div class="parent-component">
    <h3>Component Cha (Parent)</h3>
    <div class="parent-content">
      <p><strong>Theme:</strong> {{ theme }}</p>
      <p><strong>User:</strong> {{ user.name }} ({{ user.email }})</p>
      <p><strong>Language:</strong> {{ language }}</p>
      <button @click="toggleTheme" class="btn btn-primary">Toggle Theme</button>
      <button @click="changeLanguage" class="btn btn-secondary">Change Language</button>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'

interface User {
  name: string
  email: string
}

// Reactive state
const theme = ref<'light' | 'dark'>('light')
const user = ref<User>({
  name: 'John Doe',
  email: 'john@example.com'
})
const language = ref('vi')

// Provide reactive values
provide('theme', theme)
provide('user', user)
provide('language', language)

// Provide methods
const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

const changeLanguage = () => {
  language.value = language.value === 'vi' ? 'en' : 'vi'
}

provide('toggleTheme', toggleTheme)
provide('changeLanguage', changeLanguage)
</script>

<style scoped>
.parent-component {
  padding: 1.5rem;
  background: #e3f2fd;
  border-radius: 8px;
  border: 2px solid #2196f3;
  margin-bottom: 1rem;
}

.parent-content {
  margin: 1rem 0;
}

.btn {
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.btn-primary {
  background: #2196f3;
  color: white;
}

.btn-secondary {
  background: #666;
  color: white;
}
</style>



