<template>
  <div class="requirements-view">
    <h1>📋 Yêu Cầu Kỹ Thuật Dự Án</h1>
    <p class="description">
      Tài liệu hướng dẫn xây dựng dự án Vue 3 với Ionic, Pinia, và Capacitor.
      Link tham khảo giao diện: 
      <a href="https://sds-tool.vercel.app/" target="_blank" class="reference-link">
        https://sds-tool.vercel.app/
      </a>
    </p>

    <div class="info-box">
      <p>💡 <strong>Lưu ý:</strong> Học viên xem UI / flow ở link trên, sau đó tự xây lại / mở rộng theo các yêu cầu kỹ thuật bên dưới.</p>
    </div>

    <!-- Mục tiêu -->
    <div class="section">
      <h2>🎯 Mục tiêu</h2>
      <div class="content-box">
        <ul class="requirements-list">
          <li>Ôn tập và thực hành Vue 3 + TypeScript (nếu muốn).</li>
          <li>Biết cách tổ chức design system, component common, composables, Pinia store.</li>
          <li>Làm được web responsive, có quản lý UI state (modal, toast, tab, table...).</li>
          <li>Biết dọn dẹp event DOM khi rời trang.</li>
        </ul>
      </div>
    </div>

    <!-- Công nghệ bắt buộc -->
    <div class="section">
      <h2>🛠 Công nghệ bắt buộc</h2>
      <div class="content-box">
        <ul class="requirements-list">
          <li><strong>Vue 3</strong> (Composition API, <code>&lt;script setup&gt;</code>)</li>
          <li><strong>Pinia</strong> – quản lý state dùng chung</li>
          <li><strong>Ionic Vue</strong> – dùng làm UI library chính</li>
          <li><strong>Capacitor</strong> – chuẩn bị sẵn để có thể build mobile (không cần build thật cũng được, nhưng cấu trúc project phải sẵn sàng)</li>
          <li><strong>SCSS hoặc CSS variables</strong> – để quản lý màu sắc, breakpoint, spacing…</li>
        </ul>
      </div>
    </div>

    <!-- Design system & SCSS -->
    <div class="section">
      <h2>🎨 Design system & SCSS</h2>
      <div class="content-box">
        <p>Tất cả màu sắc, breakpoint, font-size, spacing… phải được đặt biến (SCSS variables hoặc CSS custom properties).</p>
        <p>Khi muốn đổi màu chủ đạo / breakpoint → chỉ cần đổi ở 1 nơi là toàn hệ thống cập nhật.</p>
        
        <div class="code-example">
          <h3>Gợi ý:</h3>
          <pre><code>// colors.scss
$color-primary: #0f6b56;
$color-secondary: #fca311;
$color-bg: #f5f5f5;

// breakpoints.scss
$bp-mobile: 480px;
$bp-tablet: 768px;
$bp-desktop: 1200px;</code></pre>
        </div>
      </div>
    </div>

    <!-- Component Common -->
    <div class="section">
      <h2>🧱 Component Common (bắt buộc phải tự tạo)</h2>
      <div class="content-box">
        <p>Dùng Ionic làm nền, nhưng yêu cầu bọc lại thành component của team, để sau này tái sử dụng.</p>
        
        <h3>Cần tạo tối thiểu các component sau:</h3>
        <div class="components-grid">
          <div class="component-card">
            <h4>BaseButton</h4>
            <p>button chung</p>
          </div>
          <div class="component-card">
            <h4>BaseInput</h4>
            <p>input chung (support label, error)</p>
          </div>
          <div class="component-card">
            <h4>BaseModal</h4>
            <p>modal chung (open/close qua Pinia)</p>
          </div>
          <div class="component-card">
            <h4>BaseToast</h4>
            <p>toast / snackbar chung</p>
          </div>
          <div class="component-card">
            <h4>BaseTable</h4>
            <p>bảng hiển thị dữ liệu</p>
          </div>
          <div class="component-card">
            <h4>BaseTabs</h4>
            <p>tab chuyển nội dung</p>
          </div>
        </div>

        <div class="requirements-box">
          <h3>Yêu cầu:</h3>
          <ul>
            <li>Mỗi component phải có props + emits rõ ràng.</li>
            <li>Ưu tiên dùng slot để linh hoạt.</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Composables -->
    <div class="section">
      <h2>🧠 Composables (Logic tái sử dụng)</h2>
      <div class="content-box">
        <p>Tất cả logic có tính tái sử dụng không được nhét vào component trực tiếp, mà phải tách ra composables trong thư mục <code>composables/</code>.</p>
        
        <h3>Ví dụ có thể có:</h3>
        <div class="composables-list">
          <div class="composable-item">
            <strong>useModal()</strong> – mở / đóng modal
          </div>
          <div class="composable-item">
            <strong>useToast()</strong> – push / clear toast
          </div>
          <div class="composable-item">
            <strong>useFetch()</strong> – gọi API chung (nếu có API)
          </div>
          <div class="composable-item">
            <strong>useResponsive()</strong> – lắng nghe resize, trả về isMobile, isTablet, isDesktop
          </div>
        </div>
      </div>
    </div>

    <!-- Pinia -->
    <div class="section">
      <h2>🗂 Pinia – Quản lý state dùng chung</h2>
      <div class="content-box">
        <p>Dùng Pinia để quản lý các state:</p>
        
        <h3>UI store:</h3>
        <ul>
          <li>danh sách modal đang mở / modal hiện tại</li>
          <li>danh sách toast đang hiển thị</li>
          <li>trạng thái loading toàn hệ thống (nếu cần)</li>
        </ul>
        
        <p>Dữ liệu khác dùng chung giữa nhiều page / component (nếu có).</p>

        <div class="code-example">
          <h3>Ví dụ:</h3>
          <pre><code>// useUiStore
isModalOpen
modalName
toastList</code></pre>
        </div>
      </div>
    </div>

    <!-- Responsive -->
    <div class="section">
      <h2>📱 Responsive</h2>
      <div class="content-box">
        <p>Giao diện phải hiển thị tốt trên mobile, tablet, desktop.</p>
        <p>Dùng breakpoint từ biến SCSS (không hard-code trực tiếp trong CSS như <code>@media (min-width: 768px)</code> lặp lại lung tung).</p>
      </div>
    </div>

    <!-- Rời page phải dọn dẹp event DOM -->
    <div class="section">
      <h2>🚪 Rời page phải dọn dẹp event DOM</h2>
      <div class="content-box">
        <p>Nếu trong page / component có:</p>
        <ul>
          <li><code>addEventListener</code> lên window, document, hay element</li>
          <li><code>setInterval</code>, <code>setTimeout</code></li>
          <li><code>IntersectionObserver</code>, <code>ResizeObserver</code>, …</li>
        </ul>
        
        <p>Thì khi:</p>
        <ul>
          <li>Component bị unmount</li>
          <li>Hoặc điều hướng sang route khác</li>
        </ul>
        
        <p>→ bắt buộc phải clear / remove toàn bộ:</p>
        
        <div class="code-example">
          <h3>Dùng:</h3>
          <pre><code>onUnmounted(() => { ... })

Hoặc onBeforeRouteLeave(() => { ... }) nếu cần.</code></pre>
        </div>
      </div>
    </div>

    <!-- Tính năng bổ sung -->
    <div class="section bonus-section">
      <h2>⭐ Tính năng bổ sung (nếu còn thời gian)</h2>
      <div class="bonus-feature">
          <h3>👤 Trang Detail User với Mock API</h3>
          <p>Khi nhấn vào icon user sẽ điều hướng đến trang detail user hiển thị:</p>
          <ul>
            <li>Tên user</li>
            <li>Ngày sinh</li>
            <li>Tài khoản ngân hàng</li>
          </ul>
          
          <div class="bonus-info">
            <p><strong>Nội dung sẽ được lấy từ việc gọi một mock API bằng JSON Server.</strong></p>
            <p><strong>Mục đích:</strong> Để nắm được cách config API và tương tác API.</p>
          </div>

          <div class="code-example">
            <h3>Gợi ý cấu trúc:</h3>
            <pre><code>// Cài đặt JSON Server
npm install -g json-server

// Tạo file db.json
{
  "users": [
    {
      "id": 1,
      "name": "Nguyễn Văn A",
      "birthday": "1990-01-15",
      "bankAccount": "1234567890"
    }
  ]
}

// Chạy JSON Server
json-server --watch db.json

// Sử dụng trong composable
// composables/useUserApi.ts
export const useUserApi = () => {
  const fetchUserDetail = async (id: number) => {
    const response = await fetch(`http://localhost:3000/users/${id}`)
    return response.json()
  }
  return { fetchUserDetail }
}</code></pre>
          </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary-section">
      <h2>✅ Tóm tắt yêu cầu ngắn gọn</h2>
      <div class="content-box summary-box">
        <ul class="summary-list">
          <li>Dự án Vue 3 dùng Ionic + Capacitor.</li>
          <li>Màu sắc, breakpoint, spacing… → đặt trong biến SCSS/CSS.</li>
          <li>UI chung → tự tạo BaseButton, BaseInput, BaseModal, BaseToast, BaseTable, BaseTabs.</li>
          <li>Logic tái sử dụng → viết trong composables.</li>
          <li>State dùng chung (modal, toast, …) → quản lý bằng Pinia.</li>
          <li>Web phải responsive.</li>
          <li>Khi rời trang → clear toàn bộ event / interval / observer đã đăng ký với DOM / window.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Trang này chỉ hiển thị nội dung, không cần logic
</script>

<style scoped>
.requirements-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  line-height: 1.8;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 1.5rem;
}

.reference-link {
  color: #42b983;
  text-decoration: none;
  font-weight: bold;
}

.reference-link:hover {
  text-decoration: underline;
}

.info-box {
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 2rem;
}

.info-box p {
  margin: 0;
  color: #856404;
}

.section {
  margin-bottom: 3rem;
}

.section h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.8rem;
  border-bottom: 3px solid #42b983;
  padding-bottom: 0.5rem;
}

.content-box {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1rem;
}

.content-box p {
  margin: 1rem 0;
  color: #333;
}

.content-box h3 {
  color: #2c3e50;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

.requirements-list {
  list-style: none;
  padding-left: 0;
}

.requirements-list li {
  padding: 0.75rem 0;
  padding-left: 1.5rem;
  position: relative;
  color: #333;
}

.requirements-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #42b983;
  font-weight: bold;
}

.requirements-list li code {
  background: #e8e8e8;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #d63384;
}

.code-example {
  background: #2c3e50;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1.5rem 0;
  overflow-x: auto;
}

.code-example h3 {
  color: #fff;
  margin-top: 0;
  margin-bottom: 1rem;
}

.code-example pre {
  margin: 0;
  color: #f8f8f2;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.component-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  text-align: center;
}

.component-card h4 {
  margin: 0 0 0.5rem 0;
  color: #42b983;
  font-family: 'Courier New', monospace;
}

.component-card p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.requirements-box {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1.5rem;
  border-left: 4px solid #42b983;
}

.requirements-box h3 {
  margin-top: 0;
  color: #2c3e50;
}

.requirements-box ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.requirements-box li {
  margin: 0.5rem 0;
  color: #333;
}

.composables-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.5rem 0;
}

.composable-item {
  background: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #2196F3;
  color: #333;
}

.composable-item strong {
  color: #2196F3;
  font-family: 'Courier New', monospace;
}

.content-box ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.content-box ul li {
  margin: 0.5rem 0;
  color: #333;
}

.content-box ul li code {
  background: #e8e8e8;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #d63384;
}

.summary-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 2rem;
  margin-top: 3rem;
}

.summary-section h2 {
  color: white;
  border-bottom: 3px solid white;
}

.summary-box {
  background: white;
  margin-top: 1.5rem;
}

.summary-list {
  list-style: none;
  padding-left: 0;
}

.summary-list li {
  padding: 1rem 0;
  padding-left: 2rem;
  position: relative;
  color: #333;
  border-bottom: 1px solid #eee;
}

.summary-list li:last-child {
  border-bottom: none;
}

.summary-list li::before {
  content: "→";
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: bold;
  font-size: 1.2rem;
}

.bonus-section {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 12px;
  padding: 2rem;
  margin-top: 3rem;
}

.bonus-section h2 {
  color: white;
  border-bottom: 3px solid white;
}

.bonus-feature {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1.5rem;
}

.bonus-feature h3 {
  color: #f5576c;
  margin-top: 0;
  margin-bottom: 1rem;
}

.bonus-feature ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.bonus-feature ul li {
  margin: 0.5rem 0;
  color: #333;
}

.bonus-info {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  margin: 1.5rem 0;
}

.bonus-info p {
  margin: 0.5rem 0;
  color: #856404;
}

.bonus-info p:first-child {
  margin-top: 0;
}

.bonus-info p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .requirements-view {
    padding: 1rem;
  }

  h1 {
    font-size: 2rem;
  }

  .section h2 {
    font-size: 1.5rem;
  }

  .components-grid {
    grid-template-columns: 1fr;
  }

  .code-example {
    padding: 1rem;
  }

  .code-example code {
    font-size: 0.8rem;
  }
}
</style>

