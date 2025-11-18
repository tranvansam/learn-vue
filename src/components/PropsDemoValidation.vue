<template>
  <div class="props-demo-validation">
    <h4>Props với Validation</h4>
    <p><strong>Score:</strong> {{ score }}</p>
    <p><strong>Status:</strong> {{ status }}</p>
    <p><strong>Level:</strong> {{ level }}</p>
  </div>
</template>

<script setup lang="ts">
// Sử dụng object syntax với validation
const props = defineProps({
  score: {
    type: Number,
    required: true,
    validator: (value: number) => {
      return value >= 0 && value <= 100
    }
  },
  status: {
    type: String as () => 'active' | 'inactive' | 'pending',
    default: 'pending',
    validator: (value: string) => {
      return ['active', 'inactive', 'pending'].includes(value)
    }
  },
  level: {
    type: Number,
    default: 1,
    validator: (value: number) => {
      return Number.isInteger(value) && value > 0 && value <= 10
    }
  }
})
</script>

<style scoped>
.props-demo-validation {
  padding: 1rem;
  background: #fff3cd;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}
</style>

