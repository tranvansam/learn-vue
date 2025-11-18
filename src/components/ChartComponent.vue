<template>
  <div class="chart-component">
    <h3>📊 Chart Component</h3>
    <p>Component biểu đồ được tải bất đồng bộ</p>
    <div class="chart-placeholder">
      <div class="bar" v-for="(value, index) in data" :key="index" :style="{ height: value + '%' }">
        <span class="bar-value">{{ value }}</span>
      </div>
    </div>
    <p class="note">💡 Component này chỉ tải khi cần thiết</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const data = ref<number[]>([])

onMounted(() => {
  // Giả lập tải dữ liệu
  setTimeout(() => {
    data.value = [65, 80, 45, 90, 70, 55]
  }, 300)
})
</script>

<style scoped>
.chart-component {
  padding: 1.5rem;
  background: white;
  border: 2px solid #42b983;
  border-radius: 8px;
}

.chart-component h3 {
  margin-top: 0;
  color: #42b983;
}

.chart-placeholder {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 200px;
  margin: 1rem 0;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.bar {
  flex: 1;
  margin: 0 0.25rem;
  background: linear-gradient(to top, #42b983, #2ecc71);
  border-radius: 4px 4px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 0.5rem;
  min-width: 40px;
  position: relative;
}

.bar-value {
  color: white;
  font-weight: bold;
  font-size: 0.9rem;
}

.note {
  margin-top: 1rem;
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
}
</style>

