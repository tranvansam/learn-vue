<template>
  <div class="user-card">
    <h3>Thẻ người dùng</h3>
    <p><strong>Tên:</strong> {{ name }}</p>
    <p><strong>Tuổi:</strong> {{ age }}</p>
    <p v-if="age >= 18" class="status adult">Đã trưởng thành</p>
    <p v-else class="status minor">Chưa trưởng thành</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  name: string
  age: number
}

const props = defineProps<Props>()
</script>

<style scoped>
.user-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-card h3 {
  margin-top: 0;
  color: #42b983;
}

.user-card p {
  margin: 0.5rem 0;
}

.status {
  padding: 0.5rem;
  border-radius: 4px;
  font-weight: bold;
}

.status.adult {
  background: #c8e6c9;
  color: #2e7d32;
}

.status.minor {
  background: #ffe0b2;
  color: #e65100;
}
</style>

