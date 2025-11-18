<template>
  <div class="color-box" :style="{ backgroundColor: colorMap[color] }">
    <p>Màu đã chọn: <strong>{{ colorName }}</strong></p>
    <p>Mã màu: <code>{{ colorMap[color] }}</code></p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  color: 'blue' | 'green' | 'red' | 'purple'
}

const props = defineProps<Props>()

const colorMap = {
  blue: '#2196F3',
  green: '#4CAF50',
  red: '#F44336',
  purple: '#9C27B0'
}

const colorName = {
  blue: 'Xanh dương',
  green: 'Xanh lá',
  red: 'Đỏ',
  purple: 'Tím'
}[props.color]
</script>

<style scoped>
.color-box {
  padding: 2rem;
  border-radius: 8px;
  color: white;
  text-align: center;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.color-box code {
  background: rgba(0, 0, 0, 0.2);
  padding: 4px 8px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
}
</style>

