<template>
  <div class="slots-view">
    <h1>🎰 Slots trong Vue.js</h1>
    <p class="description">
      Slots cho phép component cha truyền nội dung vào component con, tạo ra các component linh hoạt và có thể tái sử dụng.
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Slots là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Slots</strong> là một cơ chế trong Vue.js cho phép bạn truyền nội dung HTML và component từ component cha vào component con. 
          Điều này giúp tạo ra các component wrapper linh hoạt, có thể tái sử dụng với nhiều nội dung khác nhau.
        </p>
        <div class="comparison">
          <div class="without-slots">
            <h4>❌ Không dùng Slots:</h4>
            <pre v-pre><code>&lt;Button text="Click me" /&gt;
// Component bị giới hạn bởi props</code></pre>
          </div>
          <div class="with-slots">
            <h4>✅ Dùng Slots:</h4>
            <pre v-pre><code>&lt;Button&gt;
  &lt;span class="icon"&gt;🚀&lt;/span&gt;
  Click me
&lt;/Button&gt;
// Linh hoạt, có thể truyền bất kỳ nội dung nào</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Default Slot -->
    <div class="section">
      <h2>1️⃣ Default Slot (Slot mặc định)</h2>
      <div class="explanation-box">
        <p>
          <strong>Default Slot</strong> là slot cơ bản nhất. Nội dung được truyền vào component con sẽ được render tại vị trí <code>&lt;slot&gt;&lt;/slot&gt;</code>.
        </p>
        <div class="code-example">
          <h4>Cách sử dụng:</h4>
          <pre v-pre><code>// Component con (SlotCard.vue)
&lt;template&gt;
  &lt;div class="card"&gt;
    &lt;h3&gt;{{ title }}&lt;/h3&gt;
    &lt;slot&gt;&lt;/slot&gt;  &lt;!-- Nội dung từ cha sẽ hiển thị ở đây --&gt;
  &lt;/div&gt;
&lt;/template&gt;

// Component cha
&lt;SlotCard title="Tiêu đề"&gt;
  &lt;p&gt;Nội dung này sẽ hiển thị trong slot&lt;/p&gt;
&lt;/SlotCard&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ thực tế:</h3>
        <div class="demo-container">
          <SlotCard title="Card với nội dung đơn giản">
            <p>Đây là nội dung được truyền vào default slot.</p>
            <p>Bạn có thể truyền bất kỳ HTML nào vào đây!</p>
          </SlotCard>

          <SlotCard title="Card với nội dung phức tạp">
            <div style="display: flex; gap: 1rem; align-items: center;">
              <span style="font-size: 2rem;">🎨</span>
              <div>
                <h4 style="margin: 0;">Nội dung phức tạp</h4>
                <p style="margin: 0.5rem 0 0 0; color: #666;">
                  Có thể truyền cả component, HTML phức tạp vào slot
                </p>
              </div>
            </div>
          </SlotCard>

          <SlotCard title="Card với footer slot">
            <p>Nội dung chính của card</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #42b983; color: white; border: none; border-radius: 4px; cursor: pointer;">
                Xem thêm
              </button>
            </template>
          </SlotCard>
        </div>
      </div>
    </div>

    <!-- Named Slots -->
    <div class="section">
      <h2>2️⃣ Named Slots (Slot có tên)</h2>
      <div class="explanation-box">
        <p>
          <strong>Named Slots</strong> cho phép bạn có nhiều slot trong một component, mỗi slot có tên riêng. 
          Sử dụng <code>v-slot:name</code> hoặc <code>#name</code> để chỉ định slot nào nhận nội dung.
        </p>
        <div class="code-example">
          <h4>Cách sử dụng:</h4>
          <pre v-pre><code>// Component con
&lt;template&gt;
  &lt;div class="card"&gt;
    &lt;slot name="header"&gt;&lt;/slot&gt;
    &lt;slot name="content"&gt;&lt;/slot&gt;
    &lt;slot name="footer"&gt;&lt;/slot&gt;
  &lt;/div&gt;
&lt;/template&gt;

// Component cha
&lt;NamedSlotCard&gt;
  &lt;template #header&gt;
    &lt;h2&gt;Tiêu đề&lt;/h2&gt;
  &lt;/template&gt;
  
  &lt;template #content&gt;
    &lt;p&gt;Nội dung chính&lt;/p&gt;
  &lt;/template&gt;
  
  &lt;template #footer&gt;
    &lt;button&gt;Xác nhận&lt;/button&gt;
  &lt;/template&gt;
&lt;/NamedSlotCard&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ thực tế:</h3>
        <div class="demo-container">
          <NamedSlotCard>
            <template #header>
              <h3 style="margin: 0; color: white;">📋 Bài viết mới</h3>
            </template>
            
            <template #content>
              <p>Đây là nội dung chính của bài viết. Bạn có thể viết bất kỳ nội dung nào ở đây.</p>
              <p>Named slots giúp bạn kiểm soát chính xác vị trí của từng phần nội dung.</p>
            </template>
            
            <template #sidebar>
              <div style="background: #fff3cd; padding: 0.5rem; border-radius: 4px;">
                <strong>💡 Mẹo:</strong> Sử dụng named slots để tạo layout linh hoạt
              </div>
            </template>
            
            <template #footer>
              <div style="display: flex; gap: 0.5rem; justify-content: center;">
                <button style="padding: 0.5rem 1rem; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">
                  Like
                </button>
                <button style="padding: 0.5rem 1rem; background: #2ecc71; color: white; border: none; border-radius: 4px; cursor: pointer;">
                  Share
                </button>
              </div>
            </template>
          </NamedSlotCard>
        </div>
      </div>
    </div>

    <!-- Scoped Slots -->
    <div class="section">
      <h2>3️⃣ Scoped Slots (Slot có phạm vi)</h2>
      <div class="explanation-box">
        <p>
          <strong>Scoped Slots</strong> cho phép component con truyền dữ liệu lên component cha thông qua slot. 
          Điều này rất hữu ích khi bạn muốn component cha quyết định cách hiển thị dữ liệu từ component con.
        </p>
        <div class="code-example">
          <h4>Cách sử dụng:</h4>
          <pre v-pre><code>// Component con (truyền dữ liệu lên)
&lt;template&gt;
  &lt;ul&gt;
    &lt;li v-for="item in items" :key="item.id"&gt;
      &lt;slot :item="item" :index="index"&gt;
        {{ item.name }}
      &lt;/slot&gt;
    &lt;/li&gt;
  &lt;/ul&gt;
&lt;/template&gt;

// Component cha (nhận dữ liệu)
&lt;ScopedSlotList :items="products"&gt;
  &lt;template #default="{ item, index, isEven }"&gt;
    &lt;div :class="{ even: isEven }"&gt;
      {{ index + 1 }}. {{ item.name }} - {{ item.price }}đ
    &lt;/div&gt;
  &lt;/template&gt;
&lt;/ScopedSlotList&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ thực tế:</h3>
        <div class="demo-container">
          <h4>Hiển thị danh sách sản phẩm với scoped slot:</h4>
          <ScopedSlotList :items="products">
            <template #default="{ item, index, isEven }">
              <div v-if="item" :style="{ 
                background: isEven ? '#f0f0f0' : 'white',
                padding: '0.75rem',
                borderRadius: '4px'
              }">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <div>
                    <strong>{{ index + 1 }}. {{ item?.name || 'N/A' }}</strong>
                    <p style="margin: 0.25rem 0 0 0; color: #666; font-size: 0.9rem;">
                      {{ item?.description || '' }}
                    </p>
                  </div>
                  <span style="color: #e74c3c; font-weight: bold; font-size: 1.1rem;">
                    {{ item?.price ? formatPrice(item.price) : 0 }}đ
                  </span>
                </div>
              </div>
            </template>
          </ScopedSlotList>
        </div>
      </div>
    </div>

    <!-- Scoped Named Slots -->
    <div class="section">
      <h2>4️⃣ Scoped Named Slots (Kết hợp cả hai)</h2>
      <div class="explanation-box">
        <p>
          Bạn có thể kết hợp <strong>Named Slots</strong> và <strong>Scoped Slots</strong> để tạo ra các component cực kỳ linh hoạt.
        </p>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: User Profile Card</h3>
        <div class="demo-container">
          <UserProfileCard :user="currentUser">
            <template #avatar="{ user }">
              <div v-if="user" style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; font-weight: bold;">
                {{ user?.name?.charAt(0) || '?' }}
              </div>
            </template>
            
            <template #name="{ user }">
              <h3 v-if="user" style="margin: 0; color: #2c3e50;">{{ user?.name || 'N/A' }} 
                <span v-if="user?.role" style="font-size: 0.8rem; color: #9b59b6; background: #f0f0f0; padding: 0.2rem 0.5rem; border-radius: 12px; margin-left: 0.5rem;">
                  {{ user.role }}
                </span>
              </h3>
            </template>
            
            <template #default="{ user, isActive }">
              <div v-if="user" style="padding: 0.5rem; background: #f8f9fa; border-radius: 4px;">
                <p style="margin: 0.25rem 0;">
                  <strong>Email:</strong> {{ user?.email || 'N/A' }}
                </p>
                <p style="margin: 0.25rem 0;">
                  <strong>Trạng thái:</strong> 
                  <span :style="{ color: isActive ? '#2ecc71' : '#e74c3c', fontWeight: 'bold' }">
                    {{ isActive ? '✅ Đang hoạt động' : '❌ Không hoạt động' }}
                  </span>
                </p>
              </div>
            </template>
            
            <template #actions="{ user }">
              <div v-if="user" style="display: flex; gap: 0.5rem;">
                <button style="padding: 0.5rem 1rem; background: #9b59b6; color: white; border: none; border-radius: 4px; cursor: pointer;">
                  Chỉnh sửa
                </button>
                <button style="padding: 0.5rem 1rem; background: #e74c3c; color: white; border: none; border-radius: 4px; cursor: pointer;">
                  Xóa
                </button>
              </div>
            </template>
          </UserProfileCard>
        </div>
      </div>
    </div>

    <!-- Fallback Content -->
    <div class="section">
      <h2>5️⃣ Fallback Content (Nội dung mặc định)</h2>
      <div class="explanation-box">
        <p>
          Bạn có thể cung cấp nội dung mặc định bên trong <code>&lt;slot&gt;</code>. 
          Nội dung này sẽ hiển thị nếu component cha không truyền nội dung vào slot.
        </p>
        <div class="code-example">
          <pre v-pre><code>&lt;template&gt;
  &lt;button&gt;
    &lt;slot&gt;
      Click me  &lt;!-- Hiển thị nếu không có nội dung từ cha --&gt;
    &lt;/slot&gt;
  &lt;/button&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ:</h3>
        <div class="demo-container">
          <SlotCard title="Card với nội dung mặc định">
            <!-- Không truyền nội dung vào default slot -->
          </SlotCard>
          <p class="note">💡 Card trên không có nội dung trong body, nhưng footer vẫn hiển thị nút mặc định vì có fallback content.</p>
        </div>
      </div>
    </div>

    <!-- Lưu ý quan trọng -->
    <div class="section important-notes">
      <h2>⚠️ Các lưu ý quan trọng</h2>
      <div class="notes-list">
        <div class="note-item">
          <h4>1. Slot không thể truy cập scope của component cha</h4>
          <p>Nội dung trong slot được compile trong scope của component cha, không phải component con.</p>
          <pre v-pre><code>// ❌ SAI - không thể truy cập biến của component con
&lt;ChildComponent&gt;
  {{ childVariable }}  // Lỗi!
&lt;/ChildComponent&gt;

// ✅ ĐÚNG - sử dụng scoped slot
&lt;ChildComponent&gt;
  &lt;template #default="{ childVariable }"&gt;
    {{ childVariable }}
  &lt;/template&gt;
&lt;/ChildComponent&gt;</code></pre>
        </div>

        <div class="note-item">
          <h4>2. V-slot chỉ có thể dùng trên &lt;template&gt;</h4>
          <p>Bạn không thể dùng <code>v-slot</code> trực tiếp trên element thông thường (trừ default slot).</p>
          <pre v-pre><code>// ❌ SAI
&lt;NamedSlotCard&gt;
  &lt;div v-slot:header&gt;...&lt;/div&gt;
&lt;/NamedSlotCard&gt;

// ✅ ĐÚNG
&lt;NamedSlotCard&gt;
  &lt;template #header&gt;...&lt;/template&gt;
&lt;/NamedSlotCard&gt;

// ✅ ĐÚNG - default slot có thể dùng trực tiếp
&lt;SlotCard&gt;
  &lt;p&gt;Nội dung&lt;/p&gt;
&lt;/SlotCard&gt;</code></pre>
        </div>

        <div class="note-item">
          <h4>3. Destructuring trong scoped slots</h4>
          <p>Bạn có thể destructure object trong scoped slot để code gọn hơn.</p>
          <pre v-pre><code>// Cách 1: Lấy toàn bộ object
&lt;template #default="slotProps"&gt;
  {{ slotProps.item.name }}
&lt;/template&gt;

// Cách 2: Destructure (khuyến nghị)
&lt;template #default="{ item, index }"&gt;
  {{ item.name }} - {{ index }}
&lt;/template&gt;

// Cách 3: Đổi tên khi destructure
&lt;template #default="{ item: product }"&gt;
  {{ product.name }}
&lt;/template&gt;</code></pre>
        </div>

        <div class="note-item">
          <h4>4. Multiple slots với cùng tên</h4>
          <p>Nếu có nhiều slot cùng tên, tất cả nội dung sẽ được render vào tất cả các slot đó.</p>
          <pre v-pre><code>&lt;template&gt;
  &lt;slot name="header"&gt;&lt;/slot&gt;
  &lt;slot name="header"&gt;&lt;/slot&gt;  &lt;!-- Cùng tên --&gt;
&lt;/template&gt;

// Nội dung sẽ hiển thị ở cả 2 vị trí
&lt;template #header&gt;Tiêu đề&lt;/template&gt;</code></pre>
        </div>

        <div class="note-item">
          <h4>5. Slot trong v-for</h4>
          <p>Khi sử dụng slot trong v-for, mỗi iteration sẽ có scope riêng.</p>
          <pre v-pre><code>&lt;template&gt;
  &lt;div v-for="item in items" :key="item.id"&gt;
    &lt;slot :item="item"&gt;&lt;/slot&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>

        <div class="note-item">
          <h4>6. Dynamic slot names</h4>
          <p>Vue 3 hỗ trợ dynamic slot names với cú pháp đặc biệt.</p>
          <pre v-pre><code>&lt;template&gt;
  &lt;slot :name="dynamicSlotName"&gt;&lt;/slot&gt;
&lt;/template&gt;

// Sử dụng
&lt;component [v-slot]="slotName"&gt;...&lt;/component&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section best-practices">
      <h2>✨ Best Practices</h2>
      <div class="practices-list">
        <div class="practice-item">
          <h4>✅ Nên làm:</h4>
          <ul>
            <li>Sử dụng named slots khi component có nhiều vùng nội dung khác nhau</li>
            <li>Cung cấp fallback content để component vẫn hoạt động khi không có nội dung</li>
            <li>Sử dụng scoped slots khi cần truyền dữ liệu từ con lên cha</li>
            <li>Destructure trong scoped slots để code dễ đọc hơn</li>
            <li>Đặt tên slot rõ ràng, mô tả đúng mục đích sử dụng</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Lạm dụng slots khi props đơn giản hơn và đủ dùng</li>
            <li>Tạo quá nhiều named slots (nên giới hạn 3-5 slots)</li>
            <li>Quên cung cấp fallback content cho các slot quan trọng</li>
            <li>Sử dụng slot khi chỉ cần truyền string đơn giản (dùng props)</li>
            <li>Đặt tên slot quá dài hoặc không rõ ràng</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>Default Slot</h3>
          <p>Slot cơ bản, nhận nội dung từ component cha</p>
          <code>&lt;slot&gt;&lt;/slot&gt;</code>
        </div>
        <div class="summary-card">
          <h3>Named Slot</h3>
          <p>Slot có tên, cho phép nhiều vùng nội dung</p>
          <code>&lt;slot name="header"&gt;&lt;/slot&gt;</code>
        </div>
        <div class="summary-card">
          <h3>Scoped Slot</h3>
          <p>Truyền dữ liệu từ component con lên cha</p>
          <code>&lt;slot :data="data"&gt;&lt;/slot&gt;</code>
        </div>
        <div class="summary-card">
          <h3>Fallback</h3>
          <p>Nội dung mặc định khi không có slot content</p>
          <code>&lt;slot&gt;Default&lt;/slot&gt;</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SlotCard from '../components/SlotCard.vue'
import NamedSlotCard from '../components/NamedSlotCard.vue'
import ScopedSlotList from '../components/ScopedSlotList.vue'
import UserProfileCard from '../components/UserProfileCard.vue'

const products = ref([
  {
    name: 'Laptop Dell XPS 15',
    price: 25000000,
    description: 'Laptop cao cấp với màn hình 4K, Intel i7'
  },
  {
    name: 'iPhone 15 Pro Max',
    price: 35000000,
    description: 'Điện thoại flagship với camera 48MP'
  },
  {
    name: 'Sony WH-1000XM5',
    price: 8000000,
    description: 'Tai nghe chống ồn chủ động cao cấp'
  },
  {
    name: 'MacBook Pro M3',
    price: 45000000,
    description: 'Laptop Apple với chip M3 mạnh mẽ'
  }
])

const currentUser = ref({
  name: 'Nguyễn Văn A',
  email: 'nguyenvana@example.com',
  isActive: true,
  role: 'Admin'
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN').format(price)
}
</script>

<style scoped>
.slots-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.section h2 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.8rem;
}

.explanation-box {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.explanation-box p {
  line-height: 1.8;
  margin-bottom: 1rem;
}

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.without-slots,
.with-slots {
  padding: 1rem;
  border-radius: 4px;
}

.without-slots {
  background: #fee;
  border-left: 4px solid #e74c3c;
}

.with-slots {
  background: #efe;
  border-left: 4px solid #2ecc71;
}

.code-example {
  background: #2c3e50;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 4px;
  margin-top: 1rem;
  overflow-x: auto;
}

.code-example h4 {
  color: #f8f8f2;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
}

.demo-section {
  margin-top: 1.5rem;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.demo-container {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
}

.note {
  color: #666;
  font-style: italic;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #fff3cd;
  border-radius: 4px;
}

.important-notes {
  background: #fff3cd;
  border: 2px solid #ffc107;
}

.important-notes h2 {
  color: #856404;
}

.notes-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.note-item {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.note-item h4 {
  color: #856404;
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.note-item p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.note-item pre {
  background: #2c3e50;
  color: #f8f8f2;
  padding: 0.75rem;
  border-radius: 4px;
  overflow-x: auto;
  margin-top: 0.5rem;
}

.note-item code {
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
}

.best-practices {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.best-practices h2 {
  color: #2e7d32;
}

.practices-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.practice-item {
  background: white;
  padding: 1rem;
  border-radius: 4px;
}

.practice-item h4 {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.practice-item ul {
  margin: 0;
  padding-left: 1.5rem;
  line-height: 1.8;
}

.practice-item li {
  margin-bottom: 0.5rem;
}

.summary {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.summary h2 {
  color: #1565c0;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.summary-card {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #2196f3;
}

.summary-card h3 {
  margin-top: 0;
  color: #1565c0;
}

.summary-card p {
  color: #666;
  margin: 0.5rem 0;
  line-height: 1.6;
}

.summary-card code {
  display: block;
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #e83e8c;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .comparison,
  .practices-list {
    grid-template-columns: 1fr;
  }
  
  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>

