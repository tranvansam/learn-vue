<template>
  <div class="user-form">
    <div class="form-group">
      <label>First Name:</label>
      <input 
        :value="firstName" 
        @input="$emit('update:firstName', ($event.target as HTMLInputElement).value)" 
        placeholder="Enter first name"
        class="form-input"
      />
    </div>
    <div class="form-group">
      <label>Last Name:</label>
      <input 
        :value="lastName" 
        @input="$emit('update:lastName', ($event.target as HTMLInputElement).value)" 
        placeholder="Enter last name"
        class="form-input"
      />
    </div>
    <div class="form-group">
      <label>Email:</label>
      <input 
        :value="email" 
        @input="$emit('update:email', ($event.target as HTMLInputElement).value)" 
        type="email"
        placeholder="Enter email"
        class="form-input"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  firstName: string
  lastName: string
  email: string
}>()

defineEmits<{
  'update:firstName': [value: string]
  'update:lastName': [value: string]
  'update:email': [value: string]
}>()
</script>

<style scoped>
.user-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: bold;
  color: #333;
}

.form-input {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #42b983;
}
</style>
