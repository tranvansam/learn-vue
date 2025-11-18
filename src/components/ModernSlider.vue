<template>
  <div class="modern-slider">
    <label v-if="label" class="slider-label">
      {{ label }}: <strong>{{ model }}</strong>
    </label>
    <input 
      type="range"
      v-model.number="model"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      class="slider-input"
    />
    <div class="slider-values">
      <span>{{ props.min }}</span>
      <span>{{ props.max }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
// defineModel với default
const model = defineModel<number>({
  default: 50
})

const props = withDefaults(defineProps<{
  label?: string
  min?: number
  max?: number
  step?: number
}>(), {
  min: 0,
  max: 100,
  step: 1
})
</script>

<style scoped>
.modern-slider {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.slider-label {
  font-weight: bold;
  color: #333;
}

.slider-label strong {
  color: #42b983;
  font-size: 1.1rem;
}

.slider-input {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: #ddd;
  outline: none;
  -webkit-appearance: none;
}

.slider-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #42b983;
  cursor: pointer;
}

.slider-input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #42b983;
  cursor: pointer;
  border: none;
}

.slider-values {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #666;
}
</style>

