<template>
  <div class="user-profile-card" v-if="user">
    <div class="profile-header">
      <slot name="avatar" :user="user">
        <div class="default-avatar">{{ user?.name?.charAt(0) || '?' }}</div>
      </slot>
      <div class="profile-info">
        <slot name="name" :user="user">
          <h3>{{ user?.name || 'N/A' }}</h3>
        </slot>
        <slot name="email" :user="user">
          <p class="email">{{ user?.email || 'N/A' }}</p>
        </slot>
      </div>
    </div>
    
    <div class="profile-body">
      <slot :user="user" :isActive="user?.isActive">
        <p>Thông tin người dùng</p>
      </slot>
    </div>
    
    <div class="profile-actions">
      <slot name="actions" :user="user">
        <button class="btn-default">Xem thêm</button>
      </slot>
    </div>
  </div>
  <div v-else class="error-message">Không có thông tin người dùng</div>
</template>

<script setup lang="ts">
defineProps<{
  user: {
    name: string
    email: string
    isActive: boolean
    role?: string
  }
}>()
</script>

<style scoped>
.user-profile-card {
  border: 2px solid #9b59b6;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
  background: white;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.default-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #9b59b6;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
}

.profile-info h3 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.email {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.profile-body {
  padding: 1rem 0;
  min-height: 50px;
}

.profile-actions {
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.btn-default {
  padding: 0.5rem 1rem;
  background: #9b59b6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-default:hover {
  background: #8e44ad;
}

.error-message {
  padding: 1rem;
  text-align: center;
  color: #e74c3c;
  font-style: italic;
}
</style>

