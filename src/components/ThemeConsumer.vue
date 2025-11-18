<template>
  <div class="theme-consumer">
    <h4>Theme Consumer</h4>
    <p>Current theme: <strong>{{ theme?.value ?? 'N/A' }}</strong></p>
    <p>Is dark mode: <strong>{{ isDark?.value ? 'Yes' : 'No' }}</strong></p>
    <button @click="toggleTheme" class="btn" :disabled="!toggleTheme">Toggle Theme</button>
  </div>
</template>

<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'

const theme = inject<Ref<'light' | 'dark'>>('theme', ref('light'))
const isDark = inject<Ref<boolean>>('isDark', ref(false))
const toggleTheme = inject<() => void>('toggleTheme', () => {})
</script>

<style scoped>
.theme-consumer {
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 8px;
  margin: 1rem 0;
}

.btn {
  padding: 0.5rem 1rem;
  margin-top: 0.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: #4caf50;
  color: white;
  font-weight: bold;
}
</style>

