<template>
  <div class="props-demo-complex">
    <h4>Complex Props với TypeScript</h4>
    <div v-if="user">
      <p><strong>User ID:</strong> {{ user.id }}</p>
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Role:</strong> {{ user.role }}</p>
      <p v-if="user.metadata">
        <strong>Metadata:</strong> {{ JSON.stringify(user.metadata) }}
      </p>
    </div>
    <div v-if="items && items.length > 0">
      <p><strong>Items:</strong></p>
      <ul>
        <li v-for="(item, index) in items" :key="index">
          {{ item.name }} - {{ item.price }}đ
        </li>
      </ul>
    </div>
    <p><strong>Callback result:</strong> {{ callbackResult }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Complex types với TypeScript
interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
  metadata?: Record<string, any>
}

interface Item {
  name: string
  price: number
}

interface Props {
  user: User
  items?: Item[]
  onLoad?: (data: User) => void  // Function prop
}

const props = defineProps<Props>()

const callbackResult = ref<string>('Chưa gọi')

onMounted(() => {
  if (props.onLoad) {
    props.onLoad(props.user)
    callbackResult.value = 'Callback đã được gọi!'
  }
})
</script>

<style scoped>
.props-demo-complex {
  padding: 1rem;
  background: #f3e5f5;
  border-radius: 4px;
  border-left: 4px solid #9c27b0;
}

.props-demo-complex ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}
</style>

