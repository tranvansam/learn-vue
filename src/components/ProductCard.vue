<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <p class="price">{{ formatPrice(product.price) }} VNĐ</p>
    <p class="description">{{ product.description }}</p>
    <span :class="['stock-badge', product.inStock ? 'in-stock' : 'out-of-stock']">
      {{ product.inStock ? 'Còn hàng' : 'Hết hàng' }}
    </span>
  </div>
</template>

<script setup lang="ts">
interface Product {
  name: string
  price: number
  description: string
  inStock: boolean
}

interface Props {
  product: Product
}

const props = defineProps<Props>()

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN').format(price)
}
</script>

<style scoped>
.product-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
}

.product-card h3 {
  margin-top: 0;
  color: #2c3e50;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #42b983;
  margin: 1rem 0;
}

.description {
  color: #666;
  margin-bottom: 1rem;
}

.stock-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: bold;
}

.stock-badge.in-stock {
  background: #c8e6c9;
  color: #2e7d32;
}

.stock-badge.out-of-stock {
  background: #ffcdd2;
  color: #c62828;
}
</style>

