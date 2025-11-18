<template>
  <div class="router-view">
    <h1>🧭 Vue Router - Hướng dẫn chi tiết</h1>
    <p class="description">
      Vue Router là thư viện routing chính thức cho Vue.js, giúp xây dựng Single
      Page Applications (SPA).
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Vue Router là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Vue Router</strong> cho phép bạn tạo các route (đường dẫn)
          khác nhau cho ứng dụng Vue, mỗi route tương ứng với một component. Khi
          người dùng điều hướng, Vue Router sẽ render component tương ứng mà
          không cần tải lại trang (SPA).
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>🎯 Nested Routes</h4>
            <p>Hỗ trợ routes lồng nhau phức tạp</p>
          </div>
          <div class="feature-card">
            <h4>🔐 Route Guards</h4>
            <p>Bảo vệ routes với authentication</p>
          </div>
          <div class="feature-card">
            <h4>⚡ Lazy Loading</h4>
            <p>Tải component khi cần (code splitting)</p>
          </div>
          <div class="feature-card">
            <h4>📝 Dynamic Routes</h4>
            <p>Routes với parameters động</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cài đặt -->
    <div class="section">
      <h2>🚀 Cài đặt và Cấu hình</h2>
      <div class="setup-box">
        <h3>1. Cài đặt</h3>
        <pre><code>npm install vue-router@4</code></pre>

        <h3>2. Tạo Router</h3>
        <pre><code>// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    }
  ]
})

export default router</code></pre>

        <h3>3. Sử dụng trong App</h3>
        <pre><code>// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')</code></pre>
      </div>
    </div>

    <!-- Basic Routing -->
    <div class="section">
      <h2>📍 Basic Routing</h2>
      <div class="demo-section">
        <h3>RouterLink và RouterView</h3>
        <div class="code-example">
          <pre><code>&lt;!-- Navigation --&gt;
&lt;router-link to="/home"&gt;Home&lt;/router-link&gt;
&lt;router-link to="/about"&gt;About&lt;/router-link&gt;

&lt;!-- Render component --&gt;
&lt;router-view /&gt;</code></pre>
        </div>

        <div class="interactive-demo">
          <h4>Thử nghiệm:</h4>
          <div class="demo-nav">
            <router-link to="/router-demo/home" class="demo-link"
              >Home</router-link
            >
            <router-link to="/router-demo/about" class="demo-link"
              >About</router-link
            >
            <router-link to="/router-demo/contact" class="demo-link"
              >Contact</router-link
            >
          </div>
          <div class="demo-view">
            <router-view v-if="$route.path.startsWith('/router-demo')" />
            <p
              v-if="!$route.path.startsWith('/router-demo')"
              class="demo-placeholder"
            >
              Chọn một link ở trên để xem demo
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Dynamic Routes -->
    <div class="section">
      <h2>🔄 Dynamic Routes</h2>
      <div class="explanation-box">
        <p>
          Dynamic routes cho phép bạn tạo routes với parameters động, ví dụ:
          <code>/user/:id</code> hoặc <code>/product/:slug</code>
        </p>
      </div>

      <div class="demo-section">
        <h3>Cấu hình Route với Params</h3>
        <div class="code-example">
          <pre><code>{
  path: '/user/:id',
  name: 'user',
  component: UserProfile
}

// Trong component
import { useRoute } from 'vue-router'
const route = useRoute()
console.log(route.params.id)  // Lấy giá trị id</code></pre>
        </div>

        <div class="interactive-demo">
          <h4>Thử nghiệm với User ID:</h4>
          <div class="demo-controls">
            <input
              v-model.number="userId"
              type="number"
              placeholder="Nhập User ID"
              class="demo-input"
            />
            <router-link
              :to="`/router-demo/user/${userId}`"
              class="btn btn-primary"
            >
              Xem Profile
            </router-link>
          </div>
          <div class="demo-view">
            <router-view v-if="$route.path.startsWith('/router-demo')" />
            <p
              v-if="!$route.path.startsWith('/router-demo')"
              class="demo-placeholder"
            >
              Nhập User ID và click "Xem Profile"
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Route Params và Query -->
    <div class="section">
      <h2>📋 Route Params và Query</h2>
      <div class="comparison-box">
        <div class="comparison-item">
          <h4>Params (/:id)</h4>
          <p>Phần của URL path</p>
          <code>/user/123</code>
          <p>→ <code>route.params.id = '123'</code></p>
        </div>
        <div class="comparison-item">
          <h4>Query (?key=value)</h4>
          <p>Phần query string</p>
          <code>/search?q=vue&page=1</code>
          <p>→ <code>route.query.q = 'vue'</code></p>
          <p>→ <code>route.query.page = '1'</code></p>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ với Query Parameters</h3>
        <div class="code-example">
          <pre><code>// Navigation với query
router.push({
  name: 'search',
  query: { q: 'vue', page: 1 }
})

// Lấy query trong component
const route = useRoute()
const searchQuery = route.query.q
const page = route.query.page</code></pre>
        </div>

        <div class="interactive-demo">
          <h4>Thử nghiệm Search:</h4>
          <div class="demo-controls">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Nhập từ khóa"
              class="demo-input"
            />
            <input
              v-model.number="pageNum"
              type="number"
              placeholder="Trang"
              class="demo-input"
            />
            <router-link
              :to="{
                path: '/router-demo/search',
                query: { q: searchQuery, page: pageNum },
              }"
              class="btn btn-primary"
            >
              Tìm kiếm
            </router-link>
          </div>
          <div class="demo-view">
            <router-view v-if="$route.path.startsWith('/router-demo')" />
            <p
              v-if="!$route.path.startsWith('/router-demo')"
              class="demo-placeholder"
            >
              Nhập từ khóa và click "Tìm kiếm"
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Programmatic Navigation -->
    <div class="section">
      <h2>🧭 Programmatic Navigation</h2>
      <div class="explanation-box">
        <p>
          Thay vì dùng <code>&lt;router-link&gt;</code>, bạn có thể điều hướng
          bằng code sử dụng <code>router.push()</code>,
          <code>router.replace()</code>, hoặc <code>router.go()</code>
        </p>
      </div>

      <div class="demo-section">
        <h3>Các phương thức Navigation</h3>
        <div class="code-example">
          <pre><code>import { useRouter } from 'vue-router'

const router = useRouter()

// Điều hướng (thêm vào history)
router.push('/home')
router.push({ name: 'user', params: { id: 123 } })

// Thay thế (không thêm vào history)
router.replace('/login')

// Điều hướng trong history
router.go(-1)  // Quay lại
router.go(1)   // Tiến tới
router.back()  // Quay lại
router.forward() // Tiến tới</code></pre>
        </div>

        <div class="interactive-demo">
          <h4>Thử nghiệm Navigation:</h4>
          <div class="demo-controls">
            <button @click="navigateToHome" class="btn btn-primary">
              Go to Home
            </button>
            <button @click="navigateToAbout" class="btn btn-primary">
              Go to About
            </button>
            <button @click="navigateWithParams" class="btn btn-primary">
              Go to User 999
            </button>
            <button @click="goBack" class="btn btn-secondary">← Back</button>
            <button @click="goForward" class="btn btn-secondary">
              Forward →
            </button>
          </div>
          <p class="current-route">
            Route hiện tại: <strong>{{ currentRoute }}</strong>
          </p>
        </div>
      </div>
    </div>

    <!-- Named Routes -->
    <div class="section">
      <h2>🏷️ Named Routes</h2>
      <div class="explanation-box">
        <p>
          Named routes cho phép bạn điều hướng bằng tên route thay vì path, giúp
          code dễ bảo trì hơn.
        </p>
      </div>

      <div class="code-example">
        <pre><code>// Định nghĩa route với name
{
  path: '/user/:id',
  name: 'user-profile',
  component: UserProfile
}

// Sử dụng
&lt;router-link :to="{ name: 'user-profile', params: { id: 123 } }"&gt;
  User Profile
&lt;/router-link&gt;

// Hoặc trong code
router.push({ name: 'user-profile', params: { id: 123 } })</code></pre>
      </div>
    </div>

    <!-- Nested Routes -->
    <div class="section">
      <h2>🔗 Nested Routes</h2>
      <div class="explanation-box">
        <p>
          Nested routes cho phép bạn tạo cấu trúc routes lồng nhau, ví dụ:
          <code>/user/:id/profile</code>, <code>/user/:id/settings</code>
        </p>
      </div>

      <div class="code-example">
        <pre><code>{
  path: '/user/:id',
  component: UserLayout,
  children: [
    {
      path: 'profile',
      component: UserProfile
    },
    {
      path: 'settings',
      component: UserSettings
    }
  ]
}

// Trong UserLayout.vue
&lt;template&gt;
  &lt;div&gt;
    &lt;h1&gt;User {{ $route.params.id }}&lt;/h1&gt;
    &lt;router-view /&gt;  &lt;!-- Render child routes --&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </div>

    <!-- Route Guards -->
    <div class="section">
      <h2>🔐 Route Guards (Navigation Guards)</h2>
      <div class="explanation-box">
        <p>
          Route guards cho phép bạn kiểm soát việc điều hướng, ví dụ: kiểm tra
          authentication trước khi vào trang.
        </p>
      </div>

      <div class="guards-grid">
        <div class="guard-card">
          <h4>beforeEach</h4>
          <p>Chạy trước mỗi navigation</p>
          <pre><code>router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})</code></pre>
        </div>
        <div class="guard-card">
          <h4>beforeEnter</h4>
          <p>Chạy trước khi vào route cụ thể</p>
          <pre><code>{
  path: '/admin',
  beforeEnter: (to, from, next) => {
    if (!isAdmin) {
      next('/')
    } else {
      next()
    }
  }
}</code></pre>
        </div>
        <div class="guard-card">
          <h4>beforeRouteEnter</h4>
          <p>Guard trong component</p>
          <pre><code>beforeRouteEnter(to, from, next) {
  // Chưa có this ở đây
  next(vm => {
    // vm là component instance
  })
}</code></pre>
        </div>
      </div>
    </div>

    <!-- Lazy Loading -->
    <div class="section">
      <h2>⚡ Lazy Loading (Code Splitting)</h2>
      <div class="explanation-box">
        <p>
          Lazy loading giúp tải component chỉ khi cần thiết, giảm bundle size
          ban đầu và cải thiện hiệu năng.
        </p>
      </div>

      <div class="code-example">
        <pre><code>// Thay vì import trực tiếp
import Home from '../views/Home.vue'

// Dùng dynamic import (lazy loading)
{
  path: '/home',
  component: () => import('../views/Home.vue')
}

// Hoặc với webpackChunkName
{
  path: '/home',
  component: () => import(
    /* webpackChunkName: "home" */ '../views/Home.vue'
  )
}</code></pre>
      </div>
    </div>

    <!-- Route Meta -->
    <div class="section">
      <h2>📝 Route Meta Fields</h2>
      <div class="explanation-box">
        <p>
          Meta fields cho phép bạn thêm thông tin tùy chỉnh vào route, thường
          dùng cho authentication, title, v.v.
        </p>
      </div>

      <div class="code-example">
        <pre><code>{
  path: '/dashboard',
  meta: {
    requiresAuth: true,
    title: 'Dashboard',
    roles: ['admin', 'user']
  }
}

// Sử dụng trong guard
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})</code></pre>
      </div>
    </div>

    <!-- Active Link -->
    <div class="section">
      <h2>✨ Active Link Styling</h2>
      <div class="explanation-box">
        <p>
          Vue Router tự động thêm class <code>router-link-active</code> và
          <code>router-link-exact-active</code> vào link đang active.
        </p>
      </div>

      <div class="code-example">
        <pre><code>&lt;style&gt;
.router-link-active {
  color: #42b983;
  font-weight: bold;
}

.router-link-exact-active {
  border-bottom: 2px solid #42b983;
}
&lt;/style&gt;</code></pre>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section">
      <h2>💡 Best Practices</h2>
      <div class="best-practices">
        <div class="practice-card">
          <h4>✅ Nên làm:</h4>
          <ul>
            <li>Dùng <code>name</code> cho routes thay vì hardcode path</li>
            <li>Sử dụng lazy loading cho routes lớn</li>
            <li>Dùng route guards để bảo vệ routes nhạy cảm</li>
            <li>Đặt tên routes rõ ràng, có ý nghĩa</li>
            <li>Sử dụng meta fields để lưu thông tin route</li>
            <li>Validate route params trong component</li>
          </ul>
        </div>
        <div class="practice-card">
          <h4>❌ Tránh:</h4>
          <ul>
            <li>Hardcode paths trong nhiều nơi</li>
            <li>Import tất cả components cùng lúc</li>
            <li>Quên xử lý lỗi trong route guards</li>
            <li>Tạo quá nhiều nested routes phức tạp</li>
            <li>Bỏ qua validation cho dynamic params</li>
            <li>Không xử lý 404 route</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📚 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>RouterLink</h3>
          <p>Component để tạo navigation links</p>
        </div>
        <div class="summary-item">
          <h3>RouterView</h3>
          <p>Component để render route component</p>
        </div>
        <div class="summary-item">
          <h3>useRouter</h3>
          <p>Composable để điều hướng programmatically</p>
        </div>
        <div class="summary-item">
          <h3>useRoute</h3>
          <p>Composable để truy cập route info</p>
        </div>
        <div class="summary-item">
          <h3>Route Guards</h3>
          <p>Kiểm soát navigation với beforeEach, beforeEnter</p>
        </div>
        <div class="summary-item">
          <h3>Lazy Loading</h3>
          <p>Tối ưu bundle size với dynamic import</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Router view chính cho nested routes (phải ở ngoài div.router-view) -->
  <router-view />
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

// Dynamic route demo
const userId = ref(123);

// Query params demo
const searchQuery = ref("vue");
const pageNum = ref(1);

// Current route
const currentRoute = computed(() => route.path);

// Programmatic navigation
const navigateToHome = () => {
  router.push("/router-demo/home");
};

const navigateToAbout = () => {
  router.push("/router-demo/about");
};

const navigateWithParams = () => {
  router.push({ name: "router-user", params: { id: 999 } });
};

const goBack = () => {
  router.go(-1);
};

const goForward = () => {
  router.go(1);
};
</script>

<style scoped>
.router-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  text-align: center;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  text-align: center;
}

.section {
  margin-bottom: 3rem;
}

h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.explanation-box {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.explanation-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.explanation-box code {
  background: white;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e83e8c;
  font-family: "Courier New", monospace;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.feature-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.feature-card h4 {
  margin-top: 0;
  color: #42b983;
}

.feature-card p {
  margin: 0.5rem 0 0 0;
  color: #666;
  font-size: 0.9rem;
}

.setup-box {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
}

.setup-box h3 {
  color: #2c3e50;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

.setup-box h3:first-child {
  margin-top: 0;
}

.setup-box pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
}

.setup-box code {
  font-family: "Courier New", monospace;
  font-size: 0.9rem;
}

.demo-section {
  margin-top: 1.5rem;
}

.code-example {
  background: #2d2d2d;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  overflow-x: auto;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  color: #a9b7c6;
  font-family: "Courier New", monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.interactive-demo {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.interactive-demo h4 {
  margin-top: 0;
  color: #2c3e50;
}

.demo-nav {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.demo-link {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  transition: background 0.3s;
}

.demo-link:hover,
.demo-link.router-link-active {
  background: #35a372;
}

.demo-view {
  min-height: 100px;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
  border: 2px dashed #42b983;
}

.demo-placeholder {
  text-align: center;
  color: #999;
  font-style: italic;
  margin: 0;
  padding: 2rem;
}

.demo-controls {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.demo-input {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  min-width: 150px;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  text-decoration: none;
  display: inline-block;
  transition: all 0.3s;
}

.btn-primary {
  background: #42b983;
  color: white;
}

.btn-primary:hover {
  background: #35a372;
}

.btn-secondary {
  background: #666;
  color: white;
}

.btn-secondary:hover {
  background: #555;
}

.current-route {
  margin-top: 1rem;
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 4px;
  color: #2c3e50;
}

.comparison-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.comparison-item {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.comparison-item h4 {
  margin-top: 0;
  color: #42b983;
}

.comparison-item code {
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 4px;
  display: block;
  margin: 0.5rem 0;
  font-family: "Courier New", monospace;
  color: #e83e8c;
}

.guards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.guard-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #f44336;
}

.guard-card h4 {
  margin-top: 0;
  color: #f44336;
}

.guard-card p {
  color: #666;
  margin: 0.5rem 0;
}

.guard-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.best-practices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.practice-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.practice-card h4 {
  margin-top: 0;
  margin-bottom: 1rem;
}

.practice-card:first-child h4 {
  color: #4caf50;
}

.practice-card:last-child h4 {
  color: #f44336;
}

.practice-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.practice-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.practice-card li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.practice-card:first-child li::before {
  background: #4caf50;
}

.practice-card:last-child li::before {
  background: #f44336;
}

.summary-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.summary-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-item h3 {
  margin-top: 0;
  color: white;
}

.summary-item p {
  margin: 0.5rem 0 0 0;
  line-height: 1.6;
}
</style>

