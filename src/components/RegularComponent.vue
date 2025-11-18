<template>
  <div class="regular-component">
    <h3>📦 Regular Component (Sync)</h3>
    <p>Component này được tải ngay khi ứng dụng khởi động</p>
    <div class="content">
      <p><strong>Thời gian tải:</strong> Ngay lập tức (cùng với app)</p>
      <p><strong>Bundle:</strong> Nằm trong main.js</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Component thông thường, không async
</script>

<style scoped>
.regular-component {
  padding: 2rem;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.regular-component h3 {
  margin-top: 0;
  color: white;
}

.content {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.content p {
  margin: 0.5rem 0;
}
</style>

