<template>
  <div class="child-component child-2">
    <p><strong>{{ name }}</strong> - Count từ cha: {{ parentCount }}</p>
    <p class="timestamp">Tạo lúc: {{ createdTime }}</p>
  </div>
</template>

<script setup lang="ts">
import { 
  onBeforeMount, 
  onMounted, 
  onBeforeUpdate, 
  onUpdated,
  onBeforeUnmount,
  onUnmounted
} from 'vue'

interface Props {
  name: string
  parentCount: number
}

const props = defineProps<Props>()

const createdTime = new Date().toLocaleTimeString()

const getLogStyle = (type: string): string => {
  const styles: Record<string, string> = {
    beforeMount: 'color: #FF9800; font-weight: bold;',
    mounted: 'color: #4CAF50; font-weight: bold;',
    beforeUpdate: 'color: #2196F3; font-weight: bold;',
    updated: 'color: #9C27B0; font-weight: bold;',
    beforeUnmount: 'color: #F44336; font-weight: bold;',
    unmounted: 'color: #E91E63; font-weight: bold;'
  }
  return styles[type] ?? 'color: #666;'
}

// Lifecycle Hooks
onBeforeMount(() => {
  const log = `🟡 [${props.name}] onBeforeMount: Component sắp được mount`
  console.log(`%c${log}`, getLogStyle('beforeMount'))
  console.log(`📦 [${props.name}] Props:`, props)
})

onMounted(() => {
  const log = `🟢 [${props.name}] onMounted: Component đã được mount`
  console.log(`%c${log}`, getLogStyle('mounted'))
})

onBeforeUpdate(() => {
  console.log(`🔵 [${props.name}] onBeforeUpdate: Component sắp được cập nhật`)
  console.log(`📝 [${props.name}] Dữ liệu cũ:`, { parentCount: props.parentCount })
})

onUpdated(() => {
  console.log(`🟣 [${props.name}] onUpdated: Component đã được cập nhật`)
  console.log(`✨ [${props.name}] Dữ liệu mới:`, { parentCount: props.parentCount })
})

onBeforeUnmount(() => {
  const log = `🔴 [${props.name}] onBeforeUnmount: Component sắp bị unmount`
  console.log(`%c${log}`, getLogStyle('beforeUnmount'))
})

onUnmounted(() => {
  const log = `💔 [${props.name}] onUnmounted: Component đã bị unmount`
  console.log(`%c${log}`, getLogStyle('unmounted'))
})
</script>

<style scoped>
.child-component {
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 4px;
  border: 2px solid;
}

.child-2 {
  background: #f3e5f5;
  border-color: #9C27B0;
}

.child-component p {
  margin: 0.5rem 0;
}

.timestamp {
  font-size: 0.85rem;
  color: #666;
  font-style: italic;
}
</style>

