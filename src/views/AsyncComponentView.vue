<template>
  <div class="async-component-view">
    <h1>⚡ Async Component trong Vue.js</h1>
    <p class="description">
      <strong>Async Component</strong> cho phép bạn tải component một cách bất đồng bộ, giúp cải thiện hiệu suất ứng dụng thông qua code splitting và lazy loading.
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Async Component là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Async Component</strong> là component được tải bất đồng bộ (lazy loading) thay vì tải ngay khi ứng dụng khởi động. 
          Điều này giúp giảm kích thước bundle ban đầu và cải thiện thời gian tải trang.
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>⚡ Code Splitting</h4>
            <p>Tách code thành các chunk riêng biệt</p>
          </div>
          <div class="feature-card">
            <h4>🚀 Lazy Loading</h4>
            <p>Tải component khi cần thiết</p>
          </div>
          <div class="feature-card">
            <h4>📦 Giảm Bundle Size</h4>
            <p>Giảm kích thước file JavaScript ban đầu</p>
          </div>
          <div class="feature-card">
            <h4>⏱️ Cải thiện Performance</h4>
            <p>Tăng tốc độ tải trang ban đầu</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cách sử dụng cơ bản -->
    <div class="section">
      <h2>1️⃣ Cách sử dụng cơ bản</h2>
      <div class="explanation-box">
        <p>
          Có nhiều cách để tạo Async Component trong Vue 3. Cách đơn giản nhất là sử dụng dynamic import với <code>defineAsyncComponent</code>.
        </p>
      </div>

      <div class="code-example" v-pre>
        <h4>Cách 1: Sử dụng defineAsyncComponent</h4>
        <pre><code>import { defineAsyncComponent } from 'vue'

// Component bất đồng bộ
const AsyncComponent = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)

// Sử dụng trong template
&lt;AsyncComponent /&gt;</code></pre>
      </div>

      <div class="code-example" v-pre>
        <h4>Cách 2: Dynamic import trực tiếp (Vue Router)</h4>
        <pre><code>// Trong router
{
  path: '/about',
  component: () => import('../views/AboutView.vue')
}</code></pre>
      </div>

      <div class="code-example" v-pre>
        <h4>Cách 3: Với options (loading, error, delay, timeout)</h4>
        <pre><code>import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent({
  loader: () => import('./components/HeavyComponent.vue'),
  loadingComponent: LoadingComponent,
  errorComponent: ErrorComponent,
  delay: 200,
  timeout: 3000
})</code></pre>
      </div>
    </div>

    <!-- Ví dụ thực tế -->
    <div class="section">
      <h2>2️⃣ Ví dụ thực tế</h2>
      
      <div class="demo-section">
        <h3>Ví dụ 1: Tải component khi click button</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <button @click="showHeavy = !showHeavy" class="demo-btn">
              {{ showHeavy ? 'Ẩn' : 'Tải' }} Heavy Component
            </button>
            <div v-if="showHeavy" class="component-wrapper">
              <Suspense>
                <template #default>
                  <AsyncHeavyComponent :message="'Component được tải bất đồng bộ!'" />
                </template>
                <template #fallback>
                  <div class="loading-state">
                    <div class="spinner"></div>
                    <p>Đang tải component...</p>
                  </div>
                </template>
              </Suspense>
            </div>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup&gt;
import { ref } from 'vue'
import { defineAsyncComponent } from 'vue'

const AsyncHeavyComponent = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)

const showHeavy = ref(false)
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showHeavy = !showHeavy"&gt;
    Tải Component
  &lt;/button&gt;
  
  &lt;Suspense&gt;
    &lt;AsyncHeavyComponent v-if="showHeavy" /&gt;
    &lt;template #fallback&gt;
      &lt;div&gt;Đang tải...&lt;/div&gt;
    &lt;/template&gt;
  &lt;/Suspense&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: Component với Loading và Error states</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <button @click="showChart = !showChart" class="demo-btn">
              {{ showChart ? 'Ẩn' : 'Tải' }} Chart Component
            </button>
            <div v-if="showChart" class="component-wrapper">
              <Suspense>
                <template #default>
                  <AsyncChartComponent />
                </template>
                <template #fallback>
                  <div class="loading-state">
                    <div class="spinner"></div>
                    <p>Đang tải biểu đồ...</p>
                  </div>
                </template>
              </Suspense>
            </div>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup&gt;
import { ref } from 'vue'
import { defineAsyncComponent } from 'vue'

const AsyncChartComponent = defineAsyncComponent({
  loader: () => import('./components/ChartComponent.vue'),
  delay: 200,
  timeout: 3000
})

const showChart = ref(false)
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showChart = !showChart"&gt;
    {{ showChart ? 'Ẩn' : 'Tải' }} Chart Component
  &lt;/button&gt;
  
  &lt;div v-if="showChart"&gt;
    &lt;Suspense&gt;
      &lt;template #default&gt;
        &lt;AsyncChartComponent /&gt;
      &lt;/template&gt;
      &lt;template #fallback&gt;
        &lt;div&gt;Đang tải biểu đồ...&lt;/div&gt;
      &lt;/template&gt;
    &lt;/Suspense&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section important-clarification">
        <h3>🤔 Câu hỏi thường gặp: v-if đã không render rồi, tại sao cần AsyncComponent?</h3>
        <div class="clarification-box">
          <p class="question">
            <strong>Q:</strong> Nếu dùng <code>v-if="false"</code> thì component đã không render ra DOM rồi, 
            vậy tại sao phải dùng AsyncComponent? Component bình thường với v-if cũng không render mà?
          </p>
          
          <p class="answer">
            <strong>A:</strong> Đây là sự khác biệt QUAN TRỌNG! <code>v-if</code> chỉ ảnh hưởng đến <strong>rendering</strong>, 
            KHÔNG ảnh hưởng đến <strong>code loading</strong>.
          </p>

          <div class="comparison-clarification">
            <div class="clarification-side">
              <h4>❌ Regular Component + v-if:</h4>
              <div class="code-example" v-pre>
                <pre><code>&lt;script setup&gt;
// Component được IMPORT và TẢI NGAY khi app khởi động
// Dù có v-if="false" hay không!
import ChartComponent from './components/ChartComponent.vue'

const showChart = ref(false)  // false = không render
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Component KHÔNG render trong DOM --&gt;
  &lt;!-- NHƯNG code đã được tải trong bundle! --&gt;
  &lt;ChartComponent v-if="showChart" /&gt;
&lt;/template&gt;</code></pre>
              </div>
              <div class="result-clarification bad">
                <h5>Kết quả:</h5>
                <ul>
                  <li>✅ Component KHÔNG render trong DOM (v-if="false")</li>
                  <li>❌ NHƯNG code của component VẪN có trong bundle ban đầu</li>
                  <li>❌ Bundle size vẫn lớn (bao gồm ChartComponent.vue)</li>
                  <li>❌ User vẫn phải tải code dù không dùng</li>
                </ul>
                <div class="bundle-visual">
                  <p><strong>Bundle ban đầu:</strong></p>
                  <div class="bundle-chunk">
                    <span class="chunk-item">main.js (150KB)</span>
                    <span class="chunk-item included">+ ChartComponent.vue (50KB)</span>
                    <span class="chunk-total">= 200KB tổng cộng</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="clarification-side">
              <h4>✅ Async Component + v-if:</h4>
              <div class="code-example" v-pre>
                <pre><code>&lt;script setup&gt;
import { defineAsyncComponent } from 'vue'

// Component KHÔNG được tải cho đến khi cần render
const AsyncChartComponent = defineAsyncComponent(() =>
  import('./components/ChartComponent.vue')
)

const showChart = ref(false)  // false = không render
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Component KHÔNG render trong DOM --&gt;
  &lt;!-- VÀ code CŨNG KHÔNG được tải trong bundle! --&gt;
  &lt;Suspense v-if="showChart"&gt;
    &lt;AsyncChartComponent /&gt;
  &lt;/Suspense&gt;
&lt;/template&gt;</code></pre>
              </div>
              <div class="result-clarification good">
                <h5>Kết quả:</h5>
                <ul>
                  <li>✅ Component KHÔNG render trong DOM (v-if="false")</li>
                  <li>✅ VÀ code của component CŨNG KHÔNG có trong bundle ban đầu</li>
                  <li>✅ Bundle size nhỏ hơn (không bao gồm ChartComponent.vue)</li>
                  <li>✅ User chỉ tải code khi thực sự cần (showChart = true)</li>
                </ul>
                <div class="bundle-visual">
                  <p><strong>Bundle ban đầu:</strong></p>
                  <div class="bundle-chunk">
                    <span class="chunk-item">main.js (150KB)</span>
                    <span class="chunk-item excluded">ChartComponent.vue (50KB) - CHƯA TẢI</span>
                    <span class="chunk-total">= 150KB tổng cộng</span>
                  </div>
                  <p class="chunk-later"><strong>Khi showChart = true:</strong> Tải thêm chunk-ChartComponent.js (50KB)</p>
                </div>
              </div>
            </div>
          </div>

          <div class="key-difference-box">
            <h4>🎯 Điểm khác biệt chính:</h4>
            <div class="difference-grid">
              <div class="difference-item">
                <h5>v-if chỉ ảnh hưởng:</h5>
                <ul>
                  <li>✅ Rendering (có render ra DOM hay không)</li>
                  <li>✅ Component lifecycle (created, mounted, etc.)</li>
                </ul>
              </div>
              <div class="difference-item">
                <h5>v-if KHÔNG ảnh hưởng:</h5>
                <ul>
                  <li>❌ Code loading (import statement vẫn chạy)</li>
                  <li>❌ Bundle size (code vẫn có trong bundle)</li>
                  <li>❌ Initial download (user vẫn phải tải code)</li>
                </ul>
              </div>
              <div class="difference-item">
                <h5>AsyncComponent ảnh hưởng:</h5>
                <ul>
                  <li>✅ Code loading (chỉ tải khi cần)</li>
                  <li>✅ Bundle size (code không có trong bundle chính)</li>
                  <li>✅ Initial download (user không phải tải ngay)</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="practical-example-box">
            <h4>💡 Ví dụ thực tế:</h4>
            <div class="practical-code">
              <div class="practical-side">
                <h5>Scenario: Modal chỉ hiện khi click button</h5>
                <div class="code-example" v-pre>
                  <pre><code>// ❌ Cách 1: Regular Component
&lt;script setup&gt;
import ModalComponent from './ModalComponent.vue'  // Tải ngay!
const showModal = ref(false)  // false
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showModal = true"&gt;Mở Modal&lt;/button&gt;
  &lt;ModalComponent v-if="showModal" /&gt;  // Không render, NHƯNG đã tải code
&lt;/template&gt;

// Bundle: main.js = 200KB (bao gồm ModalComponent)
// User phải tải 200KB dù có thể không bao giờ mở modal</code></pre>
                </div>
              </div>
              <div class="practical-side">
                <h5>✅ Cách 2: Async Component</h5>
                <div class="code-example" v-pre>
                  <pre><code>// ✅ Cách 2: Async Component
&lt;script setup&gt;
const AsyncModal = defineAsyncComponent(() =>
  import('./ModalComponent.vue')  // CHƯA tải!
)
const showModal = ref(false)  // false
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showModal = true"&gt;Mở Modal&lt;/button&gt;
  &lt;Suspense v-if="showModal"&gt;
    &lt;AsyncModal /&gt;  // Bây giờ mới tải code
  &lt;/Suspense&gt;
&lt;/template&gt;

// Bundle: main.js = 150KB (KHÔNG có ModalComponent)
// User chỉ tải 150KB ban đầu
// Khi click button: tải thêm chunk-ModalComponent.js (50KB)</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section important-clarification">
        <h3>🤔 Trường hợp không có v-if: Component hiển thị ngay</h3>
        <div class="clarification-box">
          <p class="question">
            <strong>Q:</strong> Nếu không có <code>v-if</code>, component được import và hiển thị luôn, 
            thì Regular Component và Async Component có khác gì không?
          </p>
          
          <p class="answer">
            <strong>A:</strong> Có khác biệt rõ ràng! Khi component được render ngay, 
            Regular Component hiển thị tức thì, còn Async Component có delay khi tải code từ network.
          </p>

          <div class="comparison-clarification">
            <div class="clarification-side">
              <h4>✅ Regular Component (hiển thị ngay):</h4>
              <div class="code-example" v-pre>
                <pre><code>&lt;script setup&gt;
// Component được import và tải NGAY khi app khởi động
import ChartComponent from './components/ChartComponent.vue'
// Code đã có sẵn trong bundle, sẵn sàng render
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Component hiển thị NGAY LẬP TỨC --&gt;
  &lt;ChartComponent /&gt;
&lt;/template&gt;</code></pre>
              </div>
              <div class="result-clarification good">
                <h5>Kết quả:</h5>
                <ul>
                  <li>✅ Component hiển thị ngay lập tức (0ms delay)</li>
                  <li>✅ Không có loading state</li>
                  <li>✅ Trải nghiệm mượt mà</li>
                  <li>❌ Code đã có trong bundle ban đầu (bundle lớn)</li>
                  <li>❌ User phải tải tất cả code trước khi app sẵn sàng</li>
                </ul>
                <div class="timeline-visual">
                  <div class="timeline-step">
                    <span class="step-time">0ms</span>
                    <span class="step-action">App khởi động → Component hiển thị ngay</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="clarification-side">
              <h4>⚠️ Async Component (hiển thị ngay):</h4>
              <div class="code-example" v-pre>
                <pre><code>&lt;script setup&gt;
import { defineAsyncComponent } from 'vue'

// Component CHƯA có trong bundle, cần tải từ network
const AsyncChartComponent = defineAsyncComponent(() =>
  import('./components/ChartComponent.vue')
)
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Component cần tải trước khi hiển thị --&gt;
  &lt;Suspense&gt;
    &lt;AsyncChartComponent /&gt;
    &lt;template #fallback&gt;
      &lt;div&gt;Đang tải...&lt;/div&gt;
    &lt;/template&gt;
  &lt;/Suspense&gt;
&lt;/template&gt;</code></pre>
              </div>
              <div class="result-clarification warning">
                <h5>Kết quả:</h5>
                <ul>
                  <li>⚠️ Component có delay khi tải (200-500ms)</li>
                  <li>⚠️ Có loading state (Suspense fallback)</li>
                  <li>⚠️ User thấy "Đang tải..." trước khi component hiển thị</li>
                  <li>✅ Code KHÔNG có trong bundle ban đầu (bundle nhỏ)</li>
                  <li>✅ User tải ít code ban đầu, app sẵn sàng nhanh hơn</li>
                </ul>
                <div class="timeline-visual">
                  <div class="timeline-step">
                    <span class="step-time">0ms</span>
                    <span class="step-action">App khởi động → Hiển thị "Đang tải..."</span>
                  </div>
                  <div class="timeline-step">
                    <span class="step-time">200-500ms</span>
                    <span class="step-action">Tải xong chunk → Component hiển thị</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="key-insight-box">
            <h4>💡 Khi nào dùng mỗi loại:</h4>
            <div class="insight-grid">
              <div class="insight-item">
                <h5>✅ Dùng Regular Component khi:</h5>
                <ul>
                  <li>Component nhỏ (&lt;20KB)</li>
                  <li>Component cần thiết cho initial render</li>
                  <li>Component ở "above the fold" (phần đầu trang)</li>
                  <li>Cần hiển thị ngay, không có delay</li>
                  <li>Component được dùng ở nhiều nơi</li>
                </ul>
                <div class="code-example" v-pre>
                  <pre><code>// ✅ Header, Navigation, Footer
import Header from './Header.vue'
import Navigation from './Navigation.vue'

// ✅ Component nhỏ, thường dùng
import Button from './Button.vue'
import Input from './Input.vue'</code></pre>
                </div>
              </div>
              <div class="insight-item">
                <h5>✅ Dùng Async Component khi:</h5>
                <ul>
                  <li>Component lớn (&gt;50KB)</li>
                  <li>Component không cần thiết cho initial render</li>
                  <li>Component ở "below the fold" (phần cuối trang)</li>
                  <li>Có thể chấp nhận delay nhỏ</li>
                  <li>Component ít khi được dùng</li>
                </ul>
                <div class="code-example" v-pre>
                  <pre><code>// ✅ Chart, Editor, Modal
const ChartComponent = defineAsyncComponent(() =>
  import('./ChartComponent.vue')
)

// ✅ Component lớn, ít dùng
const RichTextEditor = defineAsyncComponent(() =>
  import('./RichTextEditor.vue')
)</code></pre>
                </div>
              </div>
            </div>
          </div>

          <div class="comparison-table-box">
            <h4>📊 So sánh khi component hiển thị ngay:</h4>
            <div class="detailed-comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>Regular Component</th>
                    <th>Async Component</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Thời gian hiển thị</strong></td>
                    <td>Ngay lập tức (0ms)</td>
                    <td>Có delay (200-500ms)</td>
                  </tr>
                  <tr>
                    <td><strong>Loading state</strong></td>
                    <td>Không cần</td>
                    <td>Cần (Suspense fallback)</td>
                  </tr>
                  <tr>
                    <td><strong>Bundle size ban đầu</strong></td>
                    <td>Lớn (bao gồm component)</td>
                    <td>Nhỏ (không bao gồm component)</td>
                  </tr>
                  <tr>
                    <td><strong>Time to Interactive</strong></td>
                    <td>Chậm (phải tải tất cả)</td>
                    <td>Nhanh (chỉ tải core app)</td>
                  </tr>
                  <tr>
                    <td><strong>Network request</strong></td>
                    <td>Không (đã có trong bundle)</td>
                    <td>Có (fetch chunk khi render)</td>
                  </tr>
                  <tr>
                    <td><strong>Trải nghiệm user</strong></td>
                    <td>Mượt mà, không delay</td>
                    <td>Có flash loading, sau đó mượt</td>
                  </tr>
                  <tr>
                    <td><strong>Khi nào dùng</strong></td>
                    <td>Component quan trọng, cần ngay</td>
                    <td>Component lớn, có thể chờ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="practical-example-box">
            <h4>💡 Ví dụ thực tế: Homepage</h4>
            <div class="practical-code">
              <div class="practical-side">
                <h5>❌ Cách 1: Tất cả Regular Component</h5>
                <div class="code-example" v-pre>
                  <pre><code>// Homepage.vue
&lt;script setup&gt;
import Header from './Header.vue'  // 10KB - cần ngay ✅
import Hero from './Hero.vue'  // 15KB - cần ngay ✅
import Chart from './Chart.vue'  // 100KB - ở cuối trang ❌
import Footer from './Footer.vue'  // 5KB - cần ngay ✅
&lt;/script&gt;

&lt;template&gt;
  &lt;Header /&gt;
  &lt;Hero /&gt;
  &lt;Chart /&gt;  &lt;!-- Hiển thị ngay, nhưng user chưa scroll đến --&gt;
  &lt;Footer /&gt;
&lt;/template&gt;

// Bundle: main.js = 130KB
// User phải tải 130KB trước khi thấy bất kỳ gì
// Chart (100KB) được tải dù user có thể không scroll xuống</code></pre>
                </div>
                <p class="scenario-result">
                  <strong>Vấn đề:</strong> User phải đợi tải 130KB (bao gồm Chart 100KB) 
                  trước khi thấy Header và Hero. Chart được tải dù user có thể không scroll xuống xem.
                </p>
              </div>
              <div class="practical-side">
                <h5>✅ Cách 2: Mix Regular và Async</h5>
                <div class="code-example" v-pre>
                  <pre><code>// Homepage.vue
&lt;script setup&gt;
import Header from './Header.vue'  // 10KB - cần ngay ✅
import Hero from './Hero.vue'  // 15KB - cần ngay ✅
import { defineAsyncComponent } from 'vue'

// Chart chỉ tải khi component được render
const Chart = defineAsyncComponent(() =>
  import('./Chart.vue')  // 100KB - tải sau ✅
)
import Footer from './Footer.vue'  // 5KB - cần ngay ✅
&lt;/script&gt;

&lt;template&gt;
  &lt;Header /&gt;
  &lt;Hero /&gt;
  &lt;Suspense&gt;
    &lt;Chart /&gt;  &lt;!-- Tải khi render, có delay nhỏ --&gt;
    &lt;template #fallback&gt;
      &lt;div&gt;Đang tải biểu đồ...&lt;/div&gt;
    &lt;/template&gt;
  &lt;/Suspense&gt;
  &lt;Footer /&gt;
&lt;/template&gt;

// Bundle: main.js = 30KB (Header + Hero + Footer)
// User thấy Header và Hero ngay (sau 30KB)
// Chart (100KB) tải sau khi main.js load xong</code></pre>
                </div>
                <p class="scenario-result">
                  <strong>Lợi ích:</strong> User thấy Header và Hero nhanh hơn (chỉ tải 30KB). 
                  Chart có delay nhỏ khi tải, nhưng user có thể đã thấy nội dung chính rồi.
                </p>
              </div>
            </div>
          </div>

          <div class="summary-box-clarification">
            <h4>📝 Tóm tắt:</h4>
            <div class="summary-points">
              <div class="summary-point">
                <h5>Regular Component (không có v-if):</h5>
                <ul>
                  <li>✅ Hiển thị ngay lập tức</li>
                  <li>✅ Không có loading state</li>
                  <li>❌ Bundle lớn, tải chậm ban đầu</li>
                  <li><strong>→ Dùng cho component nhỏ, cần thiết ngay</strong></li>
                </ul>
              </div>
              <div class="summary-point">
                <h5>Async Component (không có v-if):</h5>
                <ul>
                  <li>⚠️ Có delay khi tải (200-500ms)</li>
                  <li>⚠️ Cần loading state (Suspense)</li>
                  <li>✅ Bundle nhỏ, tải nhanh ban đầu</li>
                  <li><strong>→ Dùng cho component lớn, có thể chờ</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 3: Modal được tải bất đồng bộ</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <button @click="showModal = true" class="demo-btn">
              Mở Modal (Async)
            </button>
            <Suspense v-if="showModal">
              <template #default>
                <AsyncModalComponent
                  title="Modal được tải bất đồng bộ"
                  content="Modal này chỉ được tải khi bạn click button!"
                  @close="showModal = false"
                  @confirm="handleConfirm"
                />
              </template>
              <template #fallback>
                <div class="loading-state">
                  <div class="spinner"></div>
                  <p>Đang tải modal...</p>
                </div>
              </template>
            </Suspense>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>const AsyncModal = defineAsyncComponent(() =>
  import('./components/ModalComponent.vue')
)

// Modal chỉ được tải khi cần hiển thị
&lt;AsyncModal v-if="showModal" @close="showModal = false" /&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Async vs Regular Component cùng nhau -->
    <div class="section">
      <h2>3️⃣ Async Component hoạt động cùng Regular Component</h2>
      
      <div class="explanation-box">
        <p>
          Trong thực tế, bạn sẽ sử dụng <strong>cả hai loại component</strong> trong cùng một ứng dụng:
          Regular component cho những phần cần thiết ngay từ đầu, và Async component cho những phần có thể tải sau.
        </p>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Mix Regular và Async Components</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <p class="info-text">
              <strong>Regular Component</strong> được tải ngay khi trang load, 
              <strong>Async Component</strong> chỉ tải khi bạn click button.
            </p>
            
            <div class="components-container">
              <!-- Regular Component - tải ngay -->
              <RegularComponent />
              
              <!-- Async Component - tải khi cần -->
              <div class="async-section">
                <button @click="showAsync = !showAsync" class="demo-btn">
                  {{ showAsync ? 'Ẩn' : 'Tải' }} Async Component
                </button>
                <div v-if="showAsync" class="component-wrapper">
                  <Suspense>
                    <template #default>
                      <AsyncHeavyComponent :message="'Component này được tải bất đồng bộ!'" />
                    </template>
                    <template #fallback>
                      <div class="loading-state">
                        <div class="spinner"></div>
                        <p>Đang tải async component...</p>
                      </div>
                    </template>
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>🔍 So sánh trực tiếp: Regular vs Async Component</h3>
        <div class="comparison-demo">
          <div class="comparison-side">
            <h4>❌ Nếu dùng Regular Component (Component bình thường):</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;script setup&gt;
// Component được import và tải NGAY khi app khởi động
import HeavyComponent from './components/HeavyComponent.vue'

const showComponent = ref(false)
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showComponent = !showComponent"&gt;
    Hiển thị Component
  &lt;/button&gt;
  
  &lt;!-- Component đã có sẵn trong memory, hiển thị ngay lập tức --&gt;
  &lt;HeavyComponent v-if="showComponent" /&gt;
&lt;/template&gt;</code></pre>
            </div>
            <div class="result-box bad">
              <h5>Kết quả:</h5>
              <ul>
                <li>✅ Component hiển thị ngay lập tức (không có delay)</li>
                <li>❌ Component đã được tải trong bundle ban đầu (+50KB)</li>
                <li>❌ Bundle size ban đầu lớn hơn</li>
                <li>❌ User phải đợi tải tất cả trước khi app sẵn sàng</li>
                <li>❌ Lãng phí nếu user không bao giờ click button</li>
              </ul>
              <div class="timeline-mini">
                <div class="timeline-segment-mini" style="width: 100%; background: #e74c3c;">
                  Tải tất cả (200KB) - 2s
                </div>
              </div>
            </div>
          </div>

          <div class="comparison-side">
            <h4>✅ Nếu dùng Async Component:</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;script setup&gt;
import { defineAsyncComponent } from 'vue'

// Component CHỈ được tải khi cần thiết
const AsyncHeavyComponent = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)

const showComponent = ref(false)
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="showComponent = !showComponent"&gt;
    Hiển thị Component
  &lt;/button&gt;
  
  &lt;!-- Component được tải khi showComponent = true --&gt;
  &lt;Suspense v-if="showComponent"&gt;
    &lt;AsyncHeavyComponent /&gt;
    &lt;template #fallback&gt;
      &lt;div&gt;Đang tải...&lt;/div&gt;
    &lt;/template&gt;
  &lt;/Suspense&gt;
&lt;/template&gt;</code></pre>
            </div>
            <div class="result-box good">
              <h5>Kết quả:</h5>
              <ul>
                <li>⚠️ Component có delay nhỏ khi tải lần đầu (~200-500ms)</li>
                <li>✅ Component KHÔNG có trong bundle ban đầu</li>
                <li>✅ Bundle size ban đầu nhỏ hơn (-50KB)</li>
                <li>✅ User có thể tương tác với app nhanh hơn</li>
                <li>✅ Chỉ tải khi user thực sự cần (tiết kiệm bandwidth)</li>
              </ul>
              <div class="timeline-mini">
                <div class="timeline-segment-mini" style="width: 75%; background: #2ecc71;">
                  Tải main (150KB) - 1.5s
                </div>
                <div class="timeline-segment-mini" style="width: 25%; background: #3498db; margin-left: 0.25rem;">
                  Async (50KB) - 0.5s (khi cần)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>📊 Bảng so sánh chi tiết:</h3>
        <div class="detailed-comparison-table">
          <table>
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th>Regular Component</th>
                <th>Async Component</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Import statement</strong></td>
                <td><code>import Component from './Component.vue'</code></td>
                <td><code>defineAsyncComponent(() => import('./Component.vue'))</code></td>
              </tr>
              <tr>
                <td><strong>Thời điểm tải</strong></td>
                <td>Ngay khi app khởi động</td>
                <td>Khi component được render lần đầu</td>
              </tr>
              <tr>
                <td><strong>Bundle location</strong></td>
                <td>Trong main.js (bundle chính)</td>
                <td>Trong chunk riêng (lazy loaded)</td>
              </tr>
              <tr>
                <td><strong>Hiển thị</strong></td>
                <td>Ngay lập tức (đã có sẵn)</td>
                <td>Có delay (cần tải từ network)</td>
              </tr>
              <tr>
                <td><strong>Loading state</strong></td>
                <td>Không cần</td>
                <td>Cần (Suspense fallback)</td>
              </tr>
              <tr>
                <td><strong>Network request</strong></td>
                <td>Không (đã có trong bundle)</td>
                <td>Có (fetch chunk khi cần)</td>
              </tr>
              <tr>
                <td><strong>Bundle size ban đầu</strong></td>
                <td>Lớn (bao gồm tất cả)</td>
                <td>Nhỏ (chỉ core app)</td>
              </tr>
              <tr>
                <td><strong>Khi nào dùng</strong></td>
                <td>Component nhỏ, thường dùng, cần thiết ngay</td>
                <td>Component lớn, ít dùng, có thể tải sau</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="demo-section">
        <h3>💡 Ví dụ thực tế trong code:</h3>
        <div class="real-example">
          <div class="example-scenario">
            <h4>Scenario: Dashboard với Chart Component</h4>
            <div class="scenario-comparison">
              <div class="scenario-regular">
                <h5>❌ Cách 1: Regular Component</h5>
                <div class="code-example" v-pre>
                  <pre><code>// Dashboard.vue
&lt;script setup&gt;
// Chart được tải ngay cả khi user không scroll xuống
import ChartComponent from './components/ChartComponent.vue'
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;!-- Chart ở cuối trang, nhưng đã được tải --&gt;
    &lt;ChartComponent v-if="showChart" /&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
                </div>
                <p class="scenario-result">
                  <strong>Vấn đề:</strong> Chart component (100KB) được tải ngay khi vào Dashboard, 
                  dù user có thể không scroll xuống xem chart. Lãng phí bandwidth và làm chậm initial load.
                </p>
              </div>

              <div class="scenario-async">
                <h5>✅ Cách 2: Async Component</h5>
                <div class="code-example" v-pre>
                  <pre><code>// Dashboard.vue
&lt;script setup&gt;
import { defineAsyncComponent } from 'vue'

// Chart chỉ tải khi user scroll gần đến vị trí chart
const ChartComponent = defineAsyncComponent(() =>
  import('./components/ChartComponent.vue')
)

const showChart = ref(false)

// Intersection Observer để tải khi scroll gần
onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      showChart.value = true
    }
  })
  observer.observe(document.getElementById('chart-placeholder'))
})
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;div id="chart-placeholder"&gt;
      &lt;Suspense v-if="showChart"&gt;
        &lt;ChartComponent /&gt;
        &lt;template #fallback&gt;
          &lt;div&gt;Đang tải biểu đồ...&lt;/div&gt;
        &lt;/template&gt;
      &lt;/Suspense&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
                </div>
                <p class="scenario-result">
                  <strong>Lợi ích:</strong> Chart chỉ được tải khi user scroll gần đến vị trí của nó. 
                  Initial load nhanh hơn, tiết kiệm bandwidth cho user không xem chart.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách hoạt động:</h3>
        <div class="workflow-box">
          <div class="workflow-step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h4>App khởi động</h4>
              <p>Regular Component được tải ngay trong bundle chính (main.js)</p>
              <div class="code-example" v-pre>
                <pre><code>// main.js chứa RegularComponent
import RegularComponent from './RegularComponent.vue'</code></pre>
              </div>
            </div>
          </div>

          <div class="workflow-arrow">↓</div>

          <div class="workflow-step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h4>User tương tác</h4>
              <p>Khi user click button, Async Component bắt đầu tải</p>
              <div class="code-example" v-pre>
                <pre><code>// Network request để tải chunk
fetch('/chunk-HeavyComponent.js')</code></pre>
              </div>
            </div>
          </div>

          <div class="workflow-arrow">↓</div>

          <div class="workflow-step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h4>Component tải xong</h4>
              <p>Async Component được render, cả hai component hoạt động cùng nhau</p>
              <div class="code-example" v-pre>
                <pre><code>// Cả hai component đều hoạt động bình thường
&lt;RegularComponent /&gt;  // Đã có sẵn
&lt;AsyncHeavyComponent /&gt;  // Vừa tải xong</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Bundle Structure:</h3>
        <div class="bundle-structure">
          <div class="bundle-item main-bundle">
            <h4>📦 main.js (Initial Bundle)</h4>
            <ul>
              <li>✅ Vue core</li>
              <li>✅ RegularComponent.vue</li>
              <li>✅ App.vue</li>
              <li>✅ Router</li>
              <li>❌ HeavyComponent.vue (chưa có)</li>
            </ul>
            <p class="bundle-size">~150KB</p>
          </div>

          <div class="bundle-item async-bundle">
            <h4>📦 chunk-HeavyComponent.js (Lazy Loaded)</h4>
            <ul>
              <li>✅ HeavyComponent.vue</li>
              <li>✅ Dependencies của nó</li>
            </ul>
            <p class="bundle-size">~50KB (tải khi cần)</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Timeline so sánh:</h3>
        <div class="timeline-comparison">
          <div class="timeline-item">
            <h4>❌ Nếu tất cả là Regular Component:</h4>
            <div class="timeline-bar">
              <div class="timeline-segment" style="width: 100%; background: #e74c3c;">
                <span>Tải tất cả (200KB) - 2s</span>
              </div>
            </div>
            <p>User phải đợi 2 giây trước khi có thể tương tác</p>
          </div>

          <div class="timeline-item">
            <h4>✅ Với Async Component:</h4>
            <div class="timeline-bar">
              <div class="timeline-segment" style="width: 75%; background: #2ecc71;">
                <span>Tải main (150KB) - 1.5s</span>
              </div>
              <div class="timeline-segment" style="width: 25%; background: #3498db; margin-left: 0.5rem;">
                <span>Async (50KB) - 0.5s (khi cần)</span>
              </div>
            </div>
            <p>User có thể tương tác sau 1.5s, async component tải sau khi cần</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Lưu ý khi mix cả hai:</h3>
        <div class="notes-grid">
          <div class="note-card">
            <h4>✅ Nên làm:</h4>
            <ul>
              <li>Dùng Regular cho component nhỏ, thường dùng</li>
              <li>Dùng Async cho component lớn, ít dùng</li>
              <li>Mix cả hai trong cùng một page</li>
              <li>Regular component có thể trigger async component</li>
            </ul>
          </div>
          <div class="note-card">
            <h4>⚠️ Lưu ý:</h4>
            <ul>
              <li>Async component có delay khi tải lần đầu</li>
              <li>Cần Suspense cho async component</li>
              <li>Regular component không cần Suspense</li>
              <li>Cả hai đều có thể nhận props và emit events</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Lợi ích -->
    <div class="section benefits">
      <h2>✨ Lợi ích của Async Component</h2>
      
      <div class="benefits-grid">
        <div class="benefit-card">
          <h4>1. Giảm Bundle Size ban đầu</h4>
          <p>
            Component không được tải ngay khi ứng dụng khởi động, giúp giảm kích thước file JavaScript ban đầu.
            Điều này đặc biệt quan trọng với các component lớn hoặc ít khi sử dụng.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ Tất cả component được tải ngay
import HeavyComponent from './HeavyComponent.vue'  // +50KB

// ✅ Chỉ tải khi cần
const HeavyComponent = defineAsyncComponent(() =>
  import('./HeavyComponent.vue')  // Tải sau
)</code></pre>
          </div>
        </div>

        <div class="benefit-card">
          <h4>2. Cải thiện Time to Interactive (TTI)</h4>
          <p>
            Người dùng có thể tương tác với ứng dụng nhanh hơn vì ít code cần parse và execute ngay từ đầu.
            Các component "nặng" chỉ được tải khi thực sự cần thiết.
          </p>
        </div>

        <div class="benefit-card">
          <h4>3. Code Splitting tự động</h4>
          <p>
            Build tools (như Vite, Webpack) tự động tách code thành các chunk riêng biệt.
            Mỗi async component sẽ là một chunk riêng, có thể cache độc lập.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Build output:
// - main.js (core app)
// - chunk-HeavyComponent.js (tải khi cần)
// - chunk-ChartComponent.js (tải khi cần)</code></pre>
          </div>
        </div>

        <div class="benefit-card">
          <h4>4. Tối ưu cho Mobile</h4>
          <p>
            Trên thiết bị di động với băng thông hạn chế, việc tải ít code ban đầu giúp trang web load nhanh hơn.
            Người dùng chỉ tải những gì họ thực sự sử dụng.
          </p>
        </div>

        <div class="benefit-card">
          <h4>5. Lazy Loading Routes</h4>
          <p>
            Vue Router tự động hỗ trợ lazy loading cho routes, giúp mỗi route chỉ tải component của nó khi được truy cập.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Router với lazy loading
{
  path: '/dashboard',
  component: () => import('./views/Dashboard.vue')
  // Dashboard chỉ tải khi user vào route này
}</code></pre>
          </div>
        </div>

        <div class="benefit-card">
          <h4>6. Cải thiện SEO và Core Web Vitals</h4>
          <p>
            Bundle nhỏ hơn giúp cải thiện các chỉ số như First Contentful Paint (FCP) và Largest Contentful Paint (LCP),
            có lợi cho SEO và trải nghiệm người dùng.
          </p>
        </div>
      </div>
    </div>

    <!-- Các lưu ý quan trọng -->
    <div class="section important-notes">
      <h2>⚠️ Các lưu ý quan trọng</h2>
      
      <div class="notes-list">
        <div class="note-item">
          <h4>1. Suspense là bắt buộc (Vue 3)</h4>
          <p>
            Trong Vue 3, bạn nên sử dụng <code>&lt;Suspense&gt;</code> để xử lý loading state của async component.
            Nếu không có Suspense, component sẽ không hiển thị cho đến khi tải xong.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ✅ ĐÚNG - Có Suspense
&lt;Suspense&gt;
  &lt;AsyncComponent /&gt;
  &lt;template #fallback&gt;
    &lt;div&gt;Loading...&lt;/div&gt;
  &lt;/template&gt;
&lt;/Suspense&gt;

// ⚠️ KHÔNG KHUYẾN NGHỊ - Không có Suspense
&lt;AsyncComponent /&gt;  // Không có loading state</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>2. Error Handling</h4>
          <p>
            Luôn xử lý lỗi khi component không thể tải được (network error, file không tồn tại, etc.).
            Có thể dùng errorComponent trong options hoặc catch trong Suspense.
          </p>
          <div class="code-example" v-pre>
            <pre><code>const AsyncComponent = defineAsyncComponent({
  loader: () => import('./Component.vue'),
  errorComponent: ErrorComponent,
  onError(error, retry, fail, attempts) {
    if (attempts <= 3) {
      retry()
    } else {
      fail()
    }
  }
})</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>3. Delay và Timeout</h4>
          <p>
            Sử dụng <code>delay</code> để tránh flash loading state khi component tải quá nhanh.
            Sử dụng <code>timeout</code> để xử lý trường hợp component tải quá lâu.
          </p>
          <div class="code-example" v-pre>
            <pre><code>defineAsyncComponent({
  loader: () => import('./Component.vue'),
  delay: 200,      // Chỉ hiện loading sau 200ms
  timeout: 3000    // Timeout sau 3 giây
})</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>4. Không nên dùng cho component nhỏ</h4>
          <p>
            Async component có overhead (network request, parsing). 
            Chỉ nên dùng cho component lớn hoặc ít khi sử dụng. Component nhỏ nên import bình thường.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ KHÔNG NÊN - Component nhỏ
const SmallButton = defineAsyncComponent(() =>
  import('./SmallButton.vue')  // Chỉ 2KB, không cần async
)

// ✅ NÊN - Component lớn
const HeavyChart = defineAsyncComponent(() =>
  import('./HeavyChart.vue')  // 200KB, nên async
)</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>5. Props và Events vẫn hoạt động bình thường</h4>
          <p>
            Async component vẫn nhận props và emit events như component thông thường.
            Không có sự khác biệt về API.
          </p>
          <div class="code-example" v-pre>
            <pre><code>&lt;AsyncComponent 
  :prop1="value1"
  :prop2="value2"
  @event="handler"
/&gt;</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>6. Prefetching và Preloading</h4>
          <p>
            Có thể prefetch component khi user hover vào link hoặc khi idle time.
            Điều này giúp component tải nhanh hơn khi user thực sự cần.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Prefetch khi hover
&lt;router-link 
  to="/dashboard"
  @mouseenter="prefetchDashboard"
&gt;
  Dashboard
&lt;/router-link&gt;

const prefetchDashboard = () => {
  import('./views/Dashboard.vue')
}</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>7. SSR (Server-Side Rendering)</h4>
          <p>
            Async component vẫn hoạt động với SSR, nhưng cần đảm bảo component có thể render trên server.
            Một số component chỉ chạy trên client (như chart libraries) cần xử lý đặc biệt.
          </p>
        </div>

        <div class="note-item">
          <h4>8. TypeScript Support</h4>
          <p>
            Khi dùng TypeScript, cần đảm bảo type được import đúng cách.
            Có thể cần type assertion hoặc generic type cho defineAsyncComponent.
          </p>
          <div class="code-example" v-pre>
            <pre><code>import type { Component } from 'vue'

const AsyncComponent = defineAsyncComponent&lt;Component&gt;(() =>
  import('./Component.vue')
)</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- So sánh -->
    <div class="section">
      <h2>⚖️ So sánh: Sync vs Async Component</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Sync Component</th>
              <th>Async Component</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bundle Size ban đầu</strong></td>
              <td>Lớn (tất cả component)</td>
              <td>Nhỏ (chỉ core app)</td>
            </tr>
            <tr>
              <td><strong>Thời gian tải ban đầu</strong></td>
              <td>Chậm</td>
              <td>Nhanh</td>
            </tr>
            <tr>
              <td><strong>Thời gian tải component</strong></td>
              <td>Ngay lập tức</td>
              <td>Có delay (network request)</td>
            </tr>
            <tr>
              <td><strong>Code Splitting</strong></td>
              <td>Không</td>
              <td>Có (tự động)</td>
            </tr>
            <tr>
              <td><strong>Loading State</strong></td>
              <td>Không cần</td>
              <td>Cần (Suspense)</td>
            </tr>
            <tr>
              <td><strong>Khi nào dùng</strong></td>
              <td>Component nhỏ, thường dùng</td>
              <td>Component lớn, ít dùng</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section best-practices">
      <h2>💡 Best Practices</h2>
      
      <div class="practices-list">
        <div class="practice-item">
          <h4>✅ Nên làm:</h4>
          <ul>
            <li>Sử dụng async component cho routes (Vue Router tự động hỗ trợ)</li>
            <li>Dùng async cho component lớn (&gt;50KB) hoặc ít khi sử dụng</li>
            <li>Luôn có loading state với Suspense</li>
            <li>Xử lý error state cho trường hợp tải thất bại</li>
            <li>Sử dụng delay để tránh flash loading state</li>
            <li>Prefetch component khi có thể (hover, idle time)</li>
            <li>Đặt tên chunk rõ ràng với webpackChunkName comment</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Dùng async cho component nhỏ, thường xuyên sử dụng</li>
            <li>Quên xử lý loading và error states</li>
            <li>Async quá nhiều component nhỏ (overhead lớn hơn lợi ích)</li>
            <li>Bỏ qua delay, gây flash loading state</li>
            <li>Không prefetch component quan trọng</li>
            <li>Dùng async cho component cần thiết cho initial render</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>defineAsyncComponent</h3>
          <p>Tạo async component với options</p>
          <code>defineAsyncComponent(() => import('./Component.vue'))</code>
        </div>
        <div class="summary-card">
          <h3>Suspense</h3>
          <p>Xử lý loading state</p>
          <code>&lt;Suspense&gt;...&lt;/Suspense&gt;</code>
        </div>
        <div class="summary-card">
          <h3>Lazy Routes</h3>
          <p>Router tự động lazy load</p>
          <code>component: () => import('./View.vue')</code>
        </div>
        <div class="summary-card">
          <h3>Code Splitting</h3>
          <p>Tự động tách thành chunks</p>
          <code>Build tool tự động xử lý</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { defineAsyncComponent } from 'vue'
import RegularComponent from '../components/RegularComponent.vue'

// Regular component - import bình thường
// RegularComponent được tải ngay khi app khởi động

// Định nghĩa async components
const AsyncHeavyComponent = defineAsyncComponent(() =>
  import('../components/HeavyComponent.vue')
)

const AsyncChartComponent = defineAsyncComponent({
  loader: () => import('../components/ChartComponent.vue'),
  delay: 200,
  timeout: 3000
})

const AsyncModalComponent = defineAsyncComponent(() =>
  import('../components/ModalComponent.vue')
)

const showHeavy = ref(false)
const showChart = ref(false)
const showModal = ref(false)
const showAsync = ref(false)

const handleConfirm = () => {
  console.log('Modal confirmed!')
  alert('Bạn đã xác nhận!')
}
</script>

<style scoped>
.async-component-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
  font-size: 2.5rem;
  text-align: center;
}

.description {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
  text-align: center;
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

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.feature-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
}

.feature-card h4 {
  margin-top: 0;
  color: white;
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
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.interactive-demo {
  margin-top: 1rem;
}

.demo-controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.demo-btn {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.demo-btn:hover {
  background: #35a372;
}

.component-wrapper {
  margin-top: 1rem;
  min-height: 100px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.benefits {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.benefits h2 {
  color: #2e7d32;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.benefit-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.benefit-card h4 {
  margin-top: 0;
  color: #2e7d32;
}

.benefit-card p {
  line-height: 1.6;
  margin-bottom: 1rem;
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
  margin-top: 1rem;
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

.comparison-table {
  overflow-x: auto;
  margin-top: 1rem;
}

.comparison-table table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.comparison-table th,
.comparison-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.comparison-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.comparison-table tr:hover {
  background: #f5f5f5;
}

.best-practices {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.best-practices h2 {
  color: #1565c0;
}

.practices-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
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
  background: #f3e5f5;
  border: 2px solid #9c27b0;
}

.summary h2 {
  color: #6a1b9a;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.summary-card {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #9c27b0;
}

.summary-card h3 {
  margin-top: 0;
  color: #6a1b9a;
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
  word-break: break-all;
}

.info-text {
  padding: 1rem;
  background: #e3f2fd;
  border-left: 4px solid #2196f3;
  border-radius: 4px;
  margin-bottom: 1rem;
  line-height: 1.6;
}

.components-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.async-section {
  margin-top: 1rem;
}

.workflow-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.workflow-step {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.step-number {
  width: 40px;
  height: 40px;
  background: #42b983;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content h4 {
  margin-top: 0;
  color: #2c3e50;
}

.workflow-arrow {
  text-align: center;
  font-size: 2rem;
  color: #42b983;
  margin: -0.5rem 0;
}

.bundle-structure {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.bundle-item {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.bundle-item h4 {
  margin-top: 0;
  color: #42b983;
}

.bundle-item ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.bundle-item li {
  margin: 0.5rem 0;
}

.bundle-size {
  padding: 0.5rem;
  background: #f5f5f5;
  border-radius: 4px;
  text-align: center;
  font-weight: bold;
  color: #666;
  margin-top: 1rem;
}

.main-bundle {
  border-left: 4px solid #2ecc71;
}

.async-bundle {
  border-left: 4px solid #3498db;
}

.timeline-comparison {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.timeline-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
}

.timeline-item h4 {
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.timeline-bar {
  display: flex;
  height: 40px;
  margin: 1rem 0;
  border-radius: 4px;
  overflow: hidden;
}

.timeline-segment {
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 0.85rem;
  padding: 0 0.5rem;
}

.notes-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.note-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.note-card h4 {
  margin-top: 0;
  color: #42b983;
}

.note-card ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.note-card li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.comparison-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.comparison-side {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.comparison-side h4 {
  margin-top: 0;
  color: #2c3e50;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.result-box {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
}

.result-box.bad {
  background: #fee;
  border-left: 4px solid #e74c3c;
}

.result-box.good {
  background: #efe;
  border-left: 4px solid #2ecc71;
}

.result-box h5 {
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.result-box ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.result-box li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.timeline-mini {
  display: flex;
  height: 30px;
  margin-top: 0.75rem;
  border-radius: 4px;
  overflow: hidden;
}

.timeline-segment-mini {
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 0.75rem;
  padding: 0 0.25rem;
  white-space: nowrap;
}

.detailed-comparison-table {
  overflow-x: auto;
  margin-top: 1rem;
}

.detailed-comparison-table table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.detailed-comparison-table th,
.detailed-comparison-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.detailed-comparison-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.detailed-comparison-table tr:hover {
  background: #f5f5f5;
}

.detailed-comparison-table code {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.85rem;
  word-break: break-all;
}

.real-example {
  margin-top: 1rem;
}

.example-scenario {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.example-scenario h4 {
  margin-top: 0;
  color: #42b983;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.scenario-comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.scenario-regular,
.scenario-async {
  padding: 1rem;
  border-radius: 4px;
}

.scenario-regular {
  background: #fee;
  border-left: 4px solid #e74c3c;
}

.scenario-async {
  background: #efe;
  border-left: 4px solid #2ecc71;
}

.scenario-regular h5,
.scenario-async h5 {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.scenario-result {
  margin-top: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 4px;
  line-height: 1.6;
  font-size: 0.9rem;
}

.important-clarification {
  background: #fff3cd;
  border: 2px solid #ffc107;
}

.important-clarification h3 {
  color: #856404;
}

.clarification-box {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
}

.question {
  padding: 1rem;
  background: #e3f2fd;
  border-left: 4px solid #2196f3;
  border-radius: 4px;
  margin-bottom: 1rem;
  line-height: 1.8;
}

.answer {
  padding: 1rem;
  background: #e8f5e9;
  border-left: 4px solid #4caf50;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  line-height: 1.8;
}

.comparison-clarification {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.clarification-side {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.clarification-side h4 {
  margin-top: 0;
  color: #2c3e50;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.result-clarification {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
}

.result-clarification.bad {
  background: #fee;
  border-left: 4px solid #e74c3c;
}

.result-clarification.good {
  background: #efe;
  border-left: 4px solid #2ecc71;
}

.result-clarification h5 {
  margin-top: 0;
  margin-bottom: 0.5rem;
}

.result-clarification ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.result-clarification li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.bundle-visual {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 4px;
}

.bundle-chunk {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.chunk-item {
  padding: 0.5rem;
  background: #f5f5f5;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
}

.chunk-item.included {
  background: #ffebee;
  color: #c62828;
  border-left: 3px solid #e74c3c;
}

.chunk-item.excluded {
  background: #e8f5e9;
  color: #2e7d32;
  border-left: 3px solid #4caf50;
  text-decoration: line-through;
  opacity: 0.7;
}

.chunk-total {
  padding: 0.5rem;
  background: #e3f2fd;
  border-radius: 4px;
  font-weight: bold;
  margin-top: 0.5rem;
}

.chunk-later {
  margin-top: 0.75rem;
  padding: 0.5rem;
  background: #fff3cd;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #856404;
}

.key-difference-box {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.key-difference-box h4 {
  margin-top: 0;
  color: #42b983;
}

.difference-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.difference-item {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.difference-item h5 {
  margin-top: 0;
  color: #2c3e50;
}

.difference-item ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.difference-item li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.practical-example-box {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.practical-example-box h4 {
  margin-top: 0;
  color: #42b983;
}

.practical-code {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.practical-side {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.practical-side h5 {
  margin-top: 0;
  color: #2c3e50;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.result-clarification.warning {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
}

.timeline-visual {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.timeline-step {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 4px;
}

.step-time {
  font-weight: bold;
  color: #42b983;
  min-width: 80px;
  font-family: monospace;
}

.step-action {
  flex: 1;
}

.key-insight-box {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.key-insight-box h4 {
  margin-top: 0;
  color: #42b983;
}

.insight-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.insight-item {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.insight-item h5 {
  margin-top: 0;
  color: #2c3e50;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
}

.insight-item ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.insight-item li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.comparison-table-box {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.comparison-table-box h4 {
  margin-top: 0;
  color: #42b983;
}

.summary-box-clarification {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #e3f2fd;
  border-radius: 8px;
  border: 2px solid #2196f3;
}

.summary-box-clarification h4 {
  margin-top: 0;
  color: #1565c0;
}

.summary-points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.summary-point {
  background: white;
  padding: 1rem;
  border-radius: 4px;
}

.summary-point h5 {
  margin-top: 0;
  color: #1565c0;
}

.summary-point ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.summary-point li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .practices-list,
  .benefits-grid,
  .bundle-structure,
  .notes-grid,
  .comparison-demo,
  .scenario-comparison,
  .comparison-clarification,
  .practical-code,
  .insight-grid,
  .summary-points {
    grid-template-columns: 1fr;
  }
  
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .timeline-bar {
    flex-direction: column;
    height: auto;
  }

  .timeline-segment {
    margin-left: 0 !important;
    margin-bottom: 0.25rem;
  }

  .timeline-mini {
    flex-direction: column;
    height: auto;
  }

  .timeline-segment-mini {
    margin-left: 0 !important;
    margin-bottom: 0.25rem;
  }
}
</style>

