<template>
  <div class="named-slot-card">
    <header class="card-header">
      <slot name="header">
        <h3>Tiêu đề mặc định</h3>
      </slot>
    </header>
    
    <main class="card-content">
      <slot name="content">
        <p>Nội dung mặc định</p>
      </slot>
    </main>
    
    <aside class="card-sidebar">
      <slot name="sidebar">
        <p class="default-text">Sidebar mặc định</p>
      </slot>
    </aside>
    
    <footer class="card-footer">
      <slot name="footer">
        <p class="default-text">Footer mặc định</p>
      </slot>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Component này không cần props, chỉ để demo named slots
</script>

<style scoped>
.named-slot-card {
  border: 2px solid #3498db;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  background: white;
  display: grid;
  grid-template-columns: 1fr 200px;
  grid-template-rows: auto 1fr auto;
  gap: 1rem;
  grid-template-areas:
    "header header"
    "content sidebar"
    "footer footer";
}

.card-header {
  grid-area: header;
  background: #3498db;
  color: white;
  padding: 0.75rem;
  border-radius: 4px;
}

.card-header h3 {
  margin: 0;
}

.card-content {
  grid-area: content;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.card-sidebar {
  grid-area: sidebar;
  padding: 1rem;
  background: #e9ecef;
  border-radius: 4px;
}

.card-footer {
  grid-area: footer;
  padding: 0.75rem;
  background: #dee2e6;
  border-radius: 4px;
  text-align: center;
}

.default-text {
  color: #999;
  font-style: italic;
  font-size: 0.9rem;
  margin: 0;
}
</style>

