<template>
  <div class="todo-list">
    <h3>Danh sách công việc</h3>
    
    <div class="add-todo">
      <input 
        v-model="newTodoText" 
        @keyup.enter="addTodo"
        type="text" 
        placeholder="Nhập công việc mới và nhấn Enter"
        class="todo-input"
      />
      <button @click="addTodo" class="add-btn">Thêm</button>
    </div>

    <ul class="todos">
      <li v-for="todo in todos" :key="todo.id" class="todo-item">
        <input 
          type="checkbox" 
          :checked="todo.completed"
          @change="toggleTodo(todo.id)"
          class="todo-checkbox"
        />
        <span 
          :class="['todo-text', { completed: todo.completed }]"
          @click="toggleTodo(todo.id)"
        >
          {{ todo.text }}
        </span>
        <button @click="deleteTodo(todo.id)" class="delete-btn">Xóa</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface Props {
  todos: Todo[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  add: [text: string]
  delete: [id: number]
  toggle: [id: number]
}>()

const newTodoText = ref('')

const addTodo = () => {
  if (newTodoText.value.trim()) {
    emit('add', newTodoText.value.trim())
    newTodoText.value = ''
  }
}

const deleteTodo = (id: number) => {
  emit('delete', id)
}

const toggleTodo = (id: number) => {
  emit('toggle', id)
}
</script>

<style scoped>
.todo-list {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.todo-list h3 {
  margin-top: 0;
  color: #2c3e50;
}

.add-todo {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.todo-input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.add-btn:hover {
  background: #35a372;
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  cursor: pointer;
  user-select: none;
}

.todo-text.completed {
  text-decoration: line-through;
  color: #999;
}

.delete-btn {
  padding: 0.5rem 1rem;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.delete-btn:hover {
  background: #d32f2f;
}
</style>

