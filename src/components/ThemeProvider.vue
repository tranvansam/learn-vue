<template>
  <div class="theme-provider" :class="theme">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, provide, computed } from 'vue'

interface Props {
  initialTheme?: 'light' | 'dark'
}

const props = withDefaults(defineProps<Props>(), {
  initialTheme: 'light'
})

const theme = ref<'light' | 'dark'>(props.initialTheme)

// Provide theme và computed styles
provide('theme', theme)

const isDark = computed(() => theme.value === 'dark')
provide('isDark', isDark)

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

provide('toggleTheme', toggleTheme)
</script>

<style scoped>
.theme-provider {
  padding: 1rem;
  border-radius: 8px;
  transition: all 0.3s;
}

.theme-provider.light {
  background: #ffffff;
  color: #000000;
}

.theme-provider.dark {
  background: #1a1a1a;
  color: #ffffff;
}
</style>



