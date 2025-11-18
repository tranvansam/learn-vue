<template>
  <div class="scoped-slot-list">
    <h3>Danh sách sản phẩm</h3>
    <ul class="product-list" v-if="items && items.length > 0">
      <li v-for="(item, index) in items" :key="index" class="product-item">
        <!-- Scoped slot: truyền dữ liệu từ component con lên component cha -->
        <slot :item="item" :index="index" :isEven="index % 2 === 0">
          <!-- Fallback nếu không có slot -->
          <div class="default-item" v-if="item">
            <strong>{{ item.name || 'N/A' }}</strong> - {{ item.price ? item.price : 0 }}đ
          </div>
        </slot>
      </li>
    </ul>
    <p v-else class="empty-message">Không có sản phẩm nào</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: Array<{
    name: string
    price: number
    description?: string
  }>
}>()
</script>

<style scoped>
.scoped-slot-list {
  border: 2px solid #e74c3c;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  background: white;
}

.scoped-slot-list h3 {
  margin-top: 0;
  color: #e74c3c;
}

.product-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.product-item {
  padding: 0.5rem;
  margin: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.product-item:last-child {
  border-bottom: none;
}

.default-item {
  padding: 0.5rem;
}

.empty-message {
  padding: 1rem;
  text-align: center;
  color: #999;
  font-style: italic;
}
</style>

