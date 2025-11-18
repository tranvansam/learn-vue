<template>
  <div class="settings-panel">
    <div class="setting-item">
      <label>Theme:</label>
      <select 
        :value="theme" 
        @change="$emit('update:theme', ($event.target as HTMLSelectElement).value)" 
        class="setting-select"
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="auto">Auto</option>
      </select>
    </div>
    <div class="setting-item">
      <label>
        <input 
          type="checkbox" 
          :checked="notifications" 
          @change="$emit('update:notifications', ($event.target as HTMLInputElement).checked)" 
        />
        Enable Notifications
      </label>
    </div>
    <div class="setting-item">
      <label>Language:</label>
      <select 
        :value="language" 
        @change="$emit('update:language', ($event.target as HTMLSelectElement).value)" 
        class="setting-select"
      >
        <option value="vi">Tiếng Việt</option>
        <option value="en">English</option>
        <option value="ja">日本語</option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  theme: string
  notifications: boolean
  language: string
}>()

defineEmits<{
  'update:theme': [value: string]
  'update:notifications': [value: boolean]
  'update:language': [value: string]
}>()
</script>

<style scoped>
.settings-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.setting-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.setting-item label {
  font-weight: bold;
  color: #333;
}

.setting-select {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.setting-select:focus {
  outline: none;
  border-color: #42b983;
}
</style>

