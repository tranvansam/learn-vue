<template>
  <div class="emit-demo-multiple">
    <h4>Multiple v-model</h4>
    <div class="input-group">
      <label>First Name:</label>
      <input 
        :value="firstName"
        @input="updateFirstName"
        type="text"
        placeholder="First name"
      />
    </div>
    <div class="input-group">
      <label>Last Name:</label>
      <input 
        :value="lastName"
        @input="updateLastName"
        type="text"
        placeholder="Last name"
      />
    </div>
    <p>Full name: {{ firstName }} {{ lastName }}</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  firstName: string
  lastName: string
}>()

const emit = defineEmits<{
  'update:firstName': [value: string]
  'update:lastName': [value: string]
}>()

const updateFirstName = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:firstName', target.value)
}

const updateLastName = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:lastName', target.value)
}
</script>

<style scoped>
.emit-demo-multiple {
  padding: 1rem;
  background: #fff3cd;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.input-group {
  margin-bottom: 1rem;
}

.input-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.input-group input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.input-group input:focus {
  outline: none;
  border-color: #ffc107;
}
</style>

