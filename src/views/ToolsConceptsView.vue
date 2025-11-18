<template>
  <div class="tools-concepts-view">
    <h1>🛠️ Công cụ & Khái niệm Vue Ecosystem</h1>
    <p class="description">
      Tìm hiểu về các công cụ và khái niệm quan trọng trong hệ sinh thái Vue.js
    </p>

    <!-- Vite -->
    <div class="section">
      <h2>⚡ Vite - Build Tool hiện đại</h2>
      
      <div class="explanation-box">
        <h3>Vite là gì?</h3>
        <p>
          <strong>Vite</strong> (phát âm là "veet", tiếng Pháp nghĩa là "nhanh") là một build tool 
          hiện đại được tạo ra bởi Evan You (người tạo Vue.js). Vite được thiết kế để cung cấp 
          trải nghiệm phát triển nhanh chóng và build tối ưu cho các dự án frontend.
        </p>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="icon">🚀</div>
          <h4>Khởi động nhanh</h4>
          <p>Server khởi động trong vài mili giây, không phụ thuộc vào kích thước dự án</p>
        </div>
        <div class="feature-card">
          <div class="icon">⚡</div>
          <h4>HMR nhanh</h4>
          <p>Hot Module Replacement (HMR) gần như tức thì khi code thay đổi</p>
        </div>
        <div class="feature-card">
          <div class="icon">📦</div>
          <h4>ESM native</h4>
          <p>Sử dụng ES Modules (ESM) native của browser, không bundle trong dev</p>
        </div>
        <div class="feature-card">
          <div class="icon">🔧</div>
          <h4>Build tối ưu</h4>
          <p>Build production sử dụng Rollup với nhiều tối ưu hóa</p>
        </div>
      </div>

      <div class="demo-section">
        <h3>Vì sao cần Vite?</h3>
        <div class="comparison-box">
          <div class="comparison-item old">
            <h4>❌ Công cụ cũ (Webpack, Parcel)</h4>
            <ul>
              <li>Khởi động chậm - phải bundle toàn bộ app trước</li>
              <li>HMR chậm - phải rebuild khi code thay đổi</li>
              <li>Phụ thuộc vào kích thước dự án</li>
              <li>Cấu hình phức tạp</li>
            </ul>
          </div>
          <div class="comparison-item new">
            <h4>✅ Vite</h4>
            <ul>
              <li>Khởi động tức thì - không cần bundle trong dev</li>
              <li>HMR tức thì - chỉ update module thay đổi</li>
              <li>Không phụ thuộc kích thước dự án</li>
              <li>Cấu hình đơn giản, zero-config</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Vite hoạt động như thế nào?</h3>
        <div class="how-it-works">
          <div class="step-card">
            <div class="step-number">1</div>
            <h4>Development Mode</h4>
            <p>
              Vite sử dụng <strong>ESM native</strong> của browser. Khi bạn import một module, 
              browser gửi request đến dev server, Vite transform module đó (nếu cần) và trả về.
              <strong>Không cần bundle</strong> trong development!
            </p>
            <pre><code>// Browser request
import App from './App.vue'

// Vite transform và serve ngay lập tức
// Không cần đợi bundle toàn bộ app</code></pre>
          </div>
          <div class="step-card">
            <div class="step-number">2</div>
            <h4>Production Build</h4>
            <p>
              Khi build production, Vite sử dụng <strong>Rollup</strong> để bundle và tối ưu code. 
              Rollup tạo ra bundle nhỏ gọn, tree-shaking tốt, và code splitting thông minh.
            </p>
            <pre><code>npm run build

// Vite sử dụng Rollup để:
// - Bundle code
// - Tree-shaking
// - Code splitting
// - Minify
// - Optimize assets</code></pre>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Môi trường sử dụng Vite</h3>
        <div class="environments">
          <div class="env-card">
            <h4>✅ Development (npm run dev)</h4>
            <ul>
              <li><strong>Dev Server:</strong> Vite dev server với HMR</li>
              <li><strong>Port:</strong> Mặc định 5173</li>
              <li><strong>Features:</strong> Hot reload, source maps, error overlay</li>
              <li><strong>Performance:</strong> Khởi động < 1 giây</li>
            </ul>
          </div>
          <div class="env-card">
            <h4>🏗️ Production (npm run build)</h4>
            <ul>
              <li><strong>Build Tool:</strong> Rollup</li>
              <li><strong>Output:</strong> Static files trong <code>dist/</code></li>
              <li><strong>Optimization:</strong> Minify, tree-shaking, code splitting</li>
              <li><strong>Assets:</strong> Optimize images, CSS, fonts</li>
            </ul>
          </div>
          <div class="env-card">
            <h4>👀 Preview (npm run preview)</h4>
            <ul>
              <li><strong>Purpose:</strong> Preview production build locally</li>
              <li><strong>Server:</strong> Static file server</li>
              <li><strong>Use case:</strong> Test build trước khi deploy</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cấu hình Vite</h3>
        <div class="code-example">
          <pre><code>// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})</code></pre>
        </div>
      </div>
    </div>

    <!-- SSG vs MPA -->
    <div class="section">
      <h2>📄 SSG vs MPA - So sánh chi tiết</h2>
      
      <div class="explanation-box">
        <h3>SSG (Static Site Generation) là gì?</h3>
        <p>
          <strong>SSG</strong> là phương pháp tạo ra các trang web tĩnh tại thời điểm build. 
          Tất cả HTML được generate trước và serve như static files.
        </p>
      </div>

      <div class="explanation-box">
        <h3>MPA (Multi Page Application) là gì?</h3>
        <p>
          <strong>MPA</strong> là ứng dụng web truyền thống với nhiều trang HTML riêng biệt. 
          Mỗi trang được tải từ server khi người dùng điều hướng.
        </p>
      </div>

      <div class="comparison-section">
        <h3>So sánh SSG vs MPA</h3>
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>SSG</th>
              <th>MPA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>HTML Generation</strong></td>
              <td>✅ Generate tại build time</td>
              <td>✅ Generate tại request time</td>
            </tr>
            <tr>
              <td><strong>Server</strong></td>
              <td>Static file server (CDN)</td>
              <td>Web server (Node.js, PHP, etc.)</td>
            </tr>
            <tr>
              <td><strong>Performance</strong></td>
              <td>✅ Rất nhanh (pre-rendered)</td>
              <td>⚠️ Phụ thuộc vào server</td>
            </tr>
            <tr>
              <td><strong>SEO</strong></td>
              <td>✅ Tuyệt vời (full HTML)</td>
              <td>✅ Tốt (full HTML)</td>
            </tr>
            <tr>
              <td><strong>Dynamic Content</strong></td>
              <td>⚠️ Khó (cần rebuild)</td>
              <td>✅ Dễ dàng</td>
            </tr>
            <tr>
              <td><strong>Scalability</strong></td>
              <td>✅ Rất tốt (CDN)</td>
              <td>⚠️ Cần nhiều server</td>
            </tr>
            <tr>
              <td><strong>Cost</strong></td>
              <td>✅ Rẻ (static hosting)</td>
              <td>⚠️ Đắt hơn (server costs)</td>
            </tr>
            <tr>
              <td><strong>Use Cases</strong></td>
              <td>Blog, docs, landing pages</td>
              <td>E-commerce, admin panels</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: SSG Workflow</h3>
        <div class="workflow">
          <div class="workflow-step">
            <div class="step-number">1</div>
            <h4>Build Time</h4>
            <p>Vite/Nuxt generate HTML từ Vue components</p>
            <pre><code>npm run build

// Generate:
// - index.html
// - about.html
// - blog/post-1.html
// - ...</code></pre>
          </div>
          <div class="workflow-step">
            <div class="step-number">2</div>
            <h4>Deploy</h4>
            <p>Upload static files lên CDN/hosting</p>
            <pre><code>// Deploy to:
// - Netlify
// - Vercel
// - GitHub Pages
// - AWS S3 + CloudFront</code></pre>
          </div>
          <div class="workflow-step">
            <div class="step-number">3</div>
            <h4>User Request</h4>
            <p>CDN serve HTML đã được pre-rendered</p>
            <pre><code>// User visits /about
// CDN returns pre-rendered about.html
// Instant load!</code></pre>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: MPA Workflow</h3>
        <div class="workflow">
          <div class="workflow-step">
            <div class="step-number">1</div>
            <h4>User Request</h4>
            <p>Browser gửi request đến server</p>
            <pre><code>GET /about HTTP/1.1
Host: example.com</code></pre>
          </div>
          <div class="workflow-step">
            <div class="step-number">2</div>
            <h4>Server Processing</h4>
            <p>Server xử lý request, query database, render HTML</p>
            <pre><code>// Server:
// 1. Process request
// 2. Query database
// 3. Render template
// 4. Return HTML</code></pre>
          </div>
          <div class="workflow-step">
            <div class="step-number">3</div>
            <h4>Response</h4>
            <p>Server trả về HTML đã được render</p>
            <pre><code>HTTP/1.1 200 OK
Content-Type: text/html

&lt;html&gt;...&lt;/html&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Khi nào dùng SSG? Khi nào dùng MPA?</h3>
        <div class="use-cases-grid">
          <div class="use-case-card">
            <h4>✅ Dùng SSG khi:</h4>
            <ul>
              <li>Nội dung tĩnh hoặc ít thay đổi</li>
              <li>Cần performance cao</li>
              <li>Cần SEO tốt</li>
              <li>Blog, documentation sites</li>
              <li>Landing pages</li>
              <li>Portfolio websites</li>
              <li>Muốn giảm chi phí hosting</li>
            </ul>
          </div>
          <div class="use-case-card">
            <h4>✅ Dùng MPA khi:</h4>
            <ul>
              <li>Nội dung động, thay đổi thường xuyên</li>
              <li>Cần authentication/authorization</li>
              <li>E-commerce với real-time inventory</li>
              <li>Admin panels</li>
              <li>Dashboard với data real-time</li>
              <li>Cần server-side logic phức tạp</li>
              <li>User-generated content</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- SPA vs SSR vs SSG -->
    <div class="section">
      <h2>🔄 SPA vs SSR vs SSG</h2>
      
      <div class="explanation-box">
        <p>
          Ngoài SSG và MPA, còn có <strong>SPA (Single Page Application)</strong> và 
          <strong>SSR (Server-Side Rendering)</strong>. Hãy so sánh tất cả:
        </p>
      </div>

      <div class="comparison-section">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>SPA</th>
              <th>SSR</th>
              <th>SSG</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rendering</strong></td>
              <td>Client-side (browser)</td>
              <td>Server-side (mỗi request)</td>
              <td>Build-time (một lần)</td>
            </tr>
            <tr>
              <td><strong>Initial Load</strong></td>
              <td>⚠️ Chậm (phải tải JS)</td>
              <td>✅ Nhanh (HTML sẵn)</td>
              <td>✅ Rất nhanh (pre-rendered)</td>
            </tr>
            <tr>
              <td><strong>SEO</strong></td>
              <td>❌ Kém (cần JS)</td>
              <td>✅ Tốt (full HTML)</td>
              <td>✅ Tuyệt vời (full HTML)</td>
            </tr>
            <tr>
              <td><strong>Dynamic Content</strong></td>
              <td>✅ Tốt</td>
              <td>✅ Tốt</td>
              <td>⚠️ Khó</td>
            </tr>
            <tr>
              <td><strong>Server Load</strong></td>
              <td>✅ Thấp (static)</td>
              <td>⚠️ Cao (render mỗi request)</td>
              <td>✅ Rất thấp (static)</td>
            </tr>
            <tr>
              <td><strong>Cost</strong></td>
              <td>✅ Rẻ</td>
              <td>⚠️ Đắt</td>
              <td>✅ Rất rẻ</td>
            </tr>
            <tr>
              <td><strong>Use Cases</strong></td>
              <td>Web apps, dashboards</td>
              <td>E-commerce, social media</td>
              <td>Blog, docs, landing</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="demo-section">
        <h3>Ví dụ với Vue</h3>
        <div class="vue-examples">
          <div class="example-card">
            <h4>SPA - Vue Router</h4>
            <pre><code>// Tất cả routing ở client
// Chỉ có 1 file HTML
// JavaScript handle routing

// index.html
&lt;div id="app"&gt;&lt;/div&gt;
&lt;script src="app.js"&gt;&lt;/script&gt;

// app.js handles all routes</code></pre>
          </div>
          <div class="example-card">
            <h4>SSR - Nuxt.js</h4>
            <pre><code>// Server render HTML cho mỗi request
// User request → Server render → HTML

// Server:
app.get('/about', (req, res) => {
  const html = renderToString(AboutComponent)
  res.send(html)
})</code></pre>
          </div>
          <div class="example-card">
            <h4>SSG - VitePress, Nuxt Static</h4>
            <pre><code>// Build time generate HTML
// Deploy static files

// Build:
npm run build
// → dist/index.html
// → dist/about.html
// → dist/blog/post.html

// Deploy to CDN</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Các công cụ khác -->
    <div class="section">
      <h2>🔧 Các công cụ khác trong Vue Ecosystem</h2>
      
      <div class="tools-grid">
        <div class="tool-card">
          <h3>Nuxt.js</h3>
          <p><strong>Framework</strong> dựa trên Vue.js</p>
          <ul>
            <li>✅ SSR, SSG, SPA modes</li>
            <li>✅ File-based routing</li>
            <li>✅ Auto-imports</li>
            <li>✅ Server API routes</li>
          </ul>
        </div>
        <div class="tool-card">
          <h3>VitePress</h3>
          <p><strong>Static site generator</strong> cho docs</p>
          <ul>
            <li>✅ SSG với Vite</li>
            <li>✅ Markdown support</li>
            <li>✅ Built-in search</li>
            <li>✅ Theme customization</li>
          </ul>
        </div>
        <div class="tool-card">
          <h3>Pinia</h3>
          <p><strong>State management</strong> cho Vue</p>
          <ul>
            <li>✅ Thay thế Vuex</li>
            <li>✅ TypeScript support</li>
            <li>✅ DevTools support</li>
            <li>✅ Modular stores</li>
          </ul>
        </div>
        <div class="tool-card">
          <h3>Vue CLI</h3>
          <p><strong>Build tool</strong> (legacy)</p>
          <ul>
            <li>⚠️ Đang được thay thế bởi Vite</li>
            <li>✅ Webpack-based</li>
            <li>✅ Plugin system</li>
            <li>✅ Project scaffolding</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>Vite</h3>
          <p>Build tool hiện đại, nhanh chóng. Sử dụng ESM trong dev, Rollup trong production. Zero-config, HMR tức thì.</p>
        </div>
        <div class="summary-item">
          <h3>SSG</h3>
          <p>Generate HTML tại build time. Tốt cho blog, docs. Performance cao, SEO tốt, chi phí thấp.</p>
        </div>
        <div class="summary-item">
          <h3>MPA</h3>
          <p>Multi-page application truyền thống. Server render HTML mỗi request. Tốt cho dynamic content.</p>
        </div>
        <div class="summary-item">
          <h3>SPA vs SSR vs SSG</h3>
          <p>SPA: Client-side, SSR: Server mỗi request, SSG: Build-time. Chọn theo use case cụ thể.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Trang về công cụ và khái niệm Vue ecosystem
</script>

<style scoped>
.tools-concepts-view {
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
  margin-bottom: 1.5rem;
}

.explanation-box h3 {
  margin-top: 0;
  color: #42b983;
}

.explanation-box p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin: 1rem 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  text-align: center;
}

.feature-card .icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h4 {
  margin-top: 0;
  color: #42b983;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin: 0.5rem 0 0 0;
}

.demo-section {
  margin-top: 2rem;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.comparison-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.comparison-item {
  padding: 1.5rem;
  border-radius: 8px;
}

.comparison-item.old {
  background: #ffebee;
  border-left: 4px solid #f44336;
}

.comparison-item.new {
  background: #e8f5e9;
  border-left: 4px solid #4CAF50;
}

.comparison-item h4 {
  margin-top: 0;
}

.comparison-item ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.comparison-item li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.comparison-item li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.comparison-item.old li::before {
  background: #f44336;
}

.comparison-item.new li::before {
  background: #4CAF50;
}

.how-it-works {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.step-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  position: relative;
}

.step-number {
  position: absolute;
  top: -15px;
  left: 20px;
  background: #42b983;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.step-card h4 {
  margin-top: 1rem;
  color: #42b983;
}

.step-card p {
  color: #666;
  line-height: 1.6;
  margin: 0.5rem 0;
}

.step-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.environments {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.env-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.env-card h4 {
  margin-top: 0;
  color: #42b983;
}

.env-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.env-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.env-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
}

.env-card code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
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
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.comparison-section {
  margin-top: 2rem;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: 1rem;
}

.comparison-table th,
.comparison-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.comparison-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.comparison-table tr:hover {
  background: #f5f5f5;
}

.workflow {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.workflow-step {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  position: relative;
}

.workflow-step h4 {
  margin-top: 1rem;
  color: #42b983;
}

.workflow-step p {
  color: #666;
  line-height: 1.6;
  margin: 0.5rem 0;
}

.workflow-step pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.use-cases-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.use-case-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.use-case-card h4 {
  margin-top: 0;
  color: #42b983;
}

.use-case-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.use-case-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.use-case-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
}

.vue-examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.example-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.example-card h4 {
  margin-top: 0;
  color: #42b983;
}

.example-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.tool-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.tool-card h3 {
  margin-top: 0;
  color: #42b983;
}

.tool-card p {
  color: #666;
  margin: 0.5rem 0;
}

.tool-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.tool-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
}

.tool-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.75rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #42b983;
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

