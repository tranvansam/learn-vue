<template>
  <div class="computed-watch-view">
    <h1>⚙️ Computed, Watch và Methods</h1>
    <p class="description">
      Hiểu rõ sự khác biệt giữa computed, watch và methods là điều quan trọng để viết code Vue hiệu quả.
    </p>

    <!-- Computed Properties -->
    <div class="section">
      <h2>📊 Computed Properties</h2>
      
      <div class="explanation-box">
        <h3>Computed là gì?</h3>
        <p>
          <strong>Computed properties</strong> là các thuộc tính được tính toán dựa trên reactive data. 
          Computed chỉ re-compute khi dependencies thay đổi và được cache kết quả.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Cached</strong> - Chỉ tính lại khi dependencies thay đổi</li>
          <li>✅ <strong>Reactive</strong> - Tự động cập nhật khi data thay đổi</li>
          <li>✅ <strong>Read-only</strong> - Không nên mutate state trong computed</li>
          <li>✅ <strong>Hiệu năng cao</strong> - Tránh tính toán không cần thiết</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 1: Computed đơn giản</h3>
        <div class="code-example">
          <pre><code>const firstName = ref('Nguyễn')
const lastName = ref('Văn A')

// Computed property
const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <input v-model="firstName" type="text" placeholder="Họ" class="demo-input" />
            <input v-model="lastName" type="text" placeholder="Tên" class="demo-input" />
          </div>
          <div class="result-box">
            <p><strong>Họ tên đầy đủ (computed):</strong> {{ fullName }}</p>
            <p class="note">💡 Computed tự động cập nhật khi firstName hoặc lastName thay đổi!</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: Computed với filter</h3>
        <div class="code-example">
          <pre><code>const todos = ref([
  { id: 1, text: 'Học Vue', completed: true },
  { id: 2, text: 'Làm bài tập', completed: false }
])

// Computed để filter
const completedTodos = computed(() => {
  return todos.value.filter(todo => todo.completed)
})</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="todo-list">
            <div v-for="todo in todos" :key="todo.id" class="todo-item">
              <input 
                type="checkbox" 
                v-model="todo.completed"
                :id="`todo-${todo.id}`"
              />
              <label :for="`todo-${todo.id}`">{{ todo.text }}</label>
            </div>
          </div>
          <div class="result-box">
            <p><strong>Đã hoàn thành (computed):</strong> {{ completedTodos.length }} / {{ todos.length }}</p>
            <ul>
              <li v-for="todo in completedTodos" :key="todo.id">{{ todo.text }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Bài toán: Tính tổng giá trị đơn hàng</h3>
        <div class="problem-box">
          <p><strong>Yêu cầu:</strong> Tính tổng giá trị đơn hàng dựa trên số lượng và giá từng sản phẩm.</p>
        </div>
        <div class="interactive-demo">
          <div class="cart-items">
            <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
              <div class="item-info">
                <strong>{{ item.name }}</strong>
                <p>Giá: {{ formatPrice(item.price) }} VNĐ</p>
              </div>
              <div class="item-controls">
                <button @click="item.quantity--" :disabled="item.quantity <= 1" class="btn btn-small">-</button>
                <span class="quantity">{{ item.quantity }}</span>
                <button @click="item.quantity++" class="btn btn-small">+</button>
                <button @click="removeItem(index)" class="btn btn-danger btn-small">Xóa</button>
              </div>
              <div class="item-total">
                <strong>{{ formatPrice(item.price * item.quantity) }} VNĐ</strong>
              </div>
            </div>
          </div>
          <div class="cart-summary">
            <div class="summary-row">
              <span>Tạm tính:</span>
              <strong>{{ formatPrice(subtotal) }} VNĐ</strong>
            </div>
            <div class="summary-row">
              <span>VAT (10%):</span>
              <strong>{{ formatPrice(vat) }} VNĐ</strong>
            </div>
            <div class="summary-row total">
              <span>Tổng cộng:</span>
              <strong>{{ formatPrice(total) }} VNĐ</strong>
            </div>
            <p class="note">💡 Tất cả đều là computed - tự động tính lại khi cartItems thay đổi!</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>📋 Computed Options</h3>
        <div class="options-explanation">
          <p>
            <strong>Computed</strong> có 2 options chính: <code>get</code> và <code>set</code>. 
            Mặc định, computed là read-only (chỉ có getter). Bạn có thể thêm setter để tạo writable computed.
          </p>
        </div>

        <div class="options-grid">
          <div class="option-card">
            <h4>1. Getter (Mặc định)</h4>
            <p>Computed chỉ đọc, tự động tính toán từ dependencies</p>
            <div class="code-example" v-pre>
              <pre><code>// Cú pháp ngắn gọn (chỉ getter)
const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})

// Hoặc cú pháp đầy đủ với object
const fullName = computed({
  get() {
    return `${firstName.value} ${lastName.value}`
  }
})</code></pre>
            </div>
          </div>

          <div class="option-card">
            <h4>2. Getter + Setter (Writable)</h4>
            <p>Computed có thể ghi, cho phép thay đổi giá trị và tự động cập nhật dependencies</p>
            <div class="code-example" v-pre>
              <pre><code>const firstName = ref('Nguyễn')
const lastName = ref('Văn A')

// Writable computed
const fullName = computed({
  // Getter: Tính toán từ firstName và lastName
  get() {
    return `${firstName.value} ${lastName.value}`
  },
  // Setter: Khi gán giá trị, tự động tách thành firstName và lastName
  set(newValue: string) {
    const parts = newValue.split(' ')
    firstName.value = parts[0] || ''
    lastName.value = parts.slice(1).join(' ') || ''
  }
})

// Sử dụng
fullName.value = 'Trần Văn B'  // Tự động set firstName = 'Trần', lastName = 'Văn B'
console.log(firstName.value)  // 'Trần'
console.log(lastName.value)   // 'Văn B'</code></pre>
            </div>
            <div class="interactive-demo">
              <div class="demo-controls">
                <input v-model="writableFirstName" type="text" placeholder="Họ" class="demo-input" />
                <input v-model="writableLastName" type="text" placeholder="Tên" class="demo-input" />
                <input v-model="writableFullName" type="text" placeholder="Họ tên đầy đủ" class="demo-input" />
              </div>
              <div class="result-box">
                <p><strong>Họ:</strong> {{ writableFirstName }}</p>
                <p><strong>Tên:</strong> {{ writableLastName }}</p>
                <p><strong>Họ tên đầy đủ (computed):</strong> {{ writableFullName }}</p>
                <p class="note">💡 Thử nhập vào ô "Họ tên đầy đủ" để xem setter hoạt động!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Watch -->
    <div class="section">
      <h2>👀 Watch</h2>
      
      <div class="explanation-box">
        <h3>Watch là gì?</h3>
        <p>
          <strong>Watch</strong> cho phép bạn thực hiện side effects (tác dụng phụ) khi reactive data thay đổi. 
          Khác với computed, watch không trả về giá trị mà thực hiện các hành động.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Side effects</strong> - Thực hiện hành động khi data thay đổi</li>
          <li>✅ <strong>Async operations</strong> - Có thể gọi API, log, v.v.</li>
          <li>✅ <strong>Multiple sources</strong> - Có thể watch nhiều sources</li>
          <li>⚠️ <strong>Không cached</strong> - Chạy mỗi khi dependency thay đổi</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 1: Watch đơn giản</h3>
        <div class="code-example">
          <pre><code>const searchQuery = ref('')

// Watch searchQuery
watch(searchQuery, (newValue, oldValue) => {
  console.log(`Tìm kiếm: ${newValue}`)
  // Có thể gọi API ở đây
})</code></pre>
        </div>
        <div class="interactive-demo">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Nhập từ khóa tìm kiếm..."
            class="demo-input"
          />
          <div class="result-box">
            <p><strong>Query hiện tại:</strong> {{ searchQuery || '(trống)' }}</p>
            <div class="watch-logs">
              <h4>Watch Logs:</h4>
              <ul>
                <li v-for="(log, index) in watchLogs" :key="index">{{ log }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: Watch với immediate và deep</h3>
        <div class="code-example">
          <pre><code>// Watch với options
watch(
  () => user.name,
  (newValue) => {
    console.log('Tên đã thay đổi:', newValue)
  },
  { immediate: true, deep: true }
)</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <input v-model="user.name" type="text" placeholder="Tên" class="demo-input" />
            <input v-model.number="user.age" type="number" placeholder="Tuổi" class="demo-input" />
          </div>
          <div class="result-box">
            <p><strong>User:</strong> {{ user.name }}, {{ user.age }} tuổi</p>
            <div class="watch-logs">
              <h4>Watch Logs:</h4>
              <ul>
                <li v-for="(log, index) in userWatchLogs" :key="index">{{ log }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Bài toán: Auto-save form</h3>
        <div class="problem-box">
          <p><strong>Yêu cầu:</strong> Tự động lưu form khi người dùng nhập liệu (debounce 1 giây).</p>
        </div>
        <div class="interactive-demo">
          <div class="form-demo">
            <div class="form-group">
              <label>Tiêu đề:</label>
              <input v-model="formData.title" type="text" class="demo-input" />
            </div>
            <div class="form-group">
              <label>Nội dung:</label>
              <textarea v-model="formData.content" class="demo-input"></textarea>
            </div>
          </div>
          <div class="result-box">
            <p :class="saveStatus.class"><strong>{{ saveStatus.text }}</strong></p>
            <div class="watch-logs">
              <h4>Auto-save Logs:</h4>
              <ul>
                <li v-for="(log, index) in autoSaveLogs" :key="index">{{ log }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section important-section">
        <h3>🤔 Tại sao dùng getter function <code>() => user.value.name</code> thay vì biến trực tiếp?</h3>
        <div class="explanation-box">
          <p>
            Đây là một câu hỏi rất quan trọng! Khi watch một property bên trong object, bạn có 2 cách viết, 
            và mỗi cách có hành vi khác nhau.
          </p>
        </div>

        <div class="comparison-clarification">
          <div class="clarification-side">
            <h4>❌ Cách 1: Watch biến trực tiếp (SAI)</h4>
            <div class="code-example" v-pre>
              <pre><code>const user = ref({ name: 'John', age: 25 })

// ❌ SAI - Watch biến trực tiếp
watch(user.value.name, (newValue) => {
  console.log('Name changed:', newValue)
})

// Vấn đề:
// 1. user.value.name là giá trị tại thời điểm watch được tạo
// 2. Watch không thể track được vì đây là primitive value, không phải reactive
// 3. Khi user.value.name thay đổi, watch KHÔNG trigger!</code></pre>
            </div>
            <div class="result-clarification bad">
              <h5>Kết quả:</h5>
              <ul>
                <li>❌ Watch KHÔNG hoạt động</li>
                <li>❌ Không track được thay đổi</li>
                <li>❌ Lỗi runtime hoặc không trigger</li>
              </ul>
            </div>
          </div>

          <div class="clarification-side">
            <h4>✅ Cách 2: Watch getter function (ĐÚNG)</h4>
            <div class="code-example" v-pre>
              <pre><code>const user = ref({ name: 'John', age: 25 })

// ✅ ĐÚNG - Watch getter function
watch(
  () => user.value.name,  // Getter function
  (newValue) => {
    console.log('Name changed:', newValue)
  }
)

// Lợi ích:
// 1. Getter function được gọi mỗi lần Vue cần check
// 2. Vue có thể track user.value.name như một dependency
// 3. Khi user.value.name thay đổi, watch trigger đúng!</code></pre>
            </div>
            <div class="result-clarification good">
              <h5>Kết quả:</h5>
              <ul>
                <li>✅ Watch hoạt động đúng</li>
                <li>✅ Track được thay đổi</li>
                <li>✅ Trigger khi name thay đổi</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="key-insight-box">
          <h4>💡 Giải thích chi tiết:</h4>
          <div class="insight-item">
            <h5>1. Tại sao không dùng biến trực tiếp?</h5>
            <p>
              Khi bạn viết <code>watch(user.value.name, ...)</code>, bạn đang truyền <strong>giá trị</strong> 
              (primitive value như string, number) chứ không phải reactive reference. Vue không thể track 
              được giá trị primitive này vì nó không phải là reactive object.
            </p>
            <div class="code-example" v-pre>
              <pre><code>// user.value.name = 'John' (string - primitive value)
// Vue không thể track primitive value!
watch(user.value.name, ...)  // ❌ Không hoạt động</code></pre>
            </div>
          </div>

          <div class="insight-item">
            <h5>2. Tại sao getter function hoạt động?</h5>
            <p>
              Getter function <code>() => user.value.name</code> được gọi mỗi lần Vue cần check dependencies. 
              Khi function này chạy, Vue có thể track được <code>user.value</code> (ref) và biết rằng nó cần 
              theo dõi property <code>name</code> bên trong.
            </p>
            <div class="code-example" v-pre>
              <pre><code>// Getter function được gọi để lấy giá trị
// Vue track user.value (ref) và property 'name'
watch(() => user.value.name, ...)  // ✅ Hoạt động</code></pre>
            </div>
          </div>

          <div class="insight-item">
            <h5>3. Khi nào dùng cách nào?</h5>
            <div class="when-to-use-table">
              <table>
                <thead>
                  <tr>
                    <th>Source Type</th>
                    <th>Cách viết</th>
                    <th>Ví dụ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Ref trực tiếp</strong></td>
                    <td>Biến trực tiếp</td>
                    <td><code>watch(count, ...)</code></td>
                  </tr>
                  <tr>
                    <td><strong>Property trong object</strong></td>
                    <td>Getter function</td>
                    <td><code>watch(() => user.value.name, ...)</code></td>
                  </tr>
                  <tr>
                    <td><strong>Nhiều properties</strong></td>
                    <td>Array of getters</td>
                    <td><code>watch([() => user.value.name, () => user.value.age], ...)</code></td>
                  </tr>
                  <tr>
                    <td><strong>Toàn bộ object (deep)</strong></td>
                    <td>Ref trực tiếp + deep: true</td>
                    <td><code>watch(user, ..., { deep: true })</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="demo-section">
          <h3>Ví dụ so sánh trực tiếp:</h3>
          <div class="interactive-demo">
            <div class="demo-controls">
              <div class="watch-comparison">
                <div class="watch-side">
                  <h4>Watch với getter function (✅ Đúng)</h4>
                  <input v-model="watchGetterUser.name" type="text" placeholder="Tên" class="demo-input" />
                  <div class="watch-logs">
                    <h5>Logs:</h5>
                    <ul>
                      <li v-for="(log, index) in watchGetterLogs" :key="index">{{ log }}</li>
                    </ul>
                  </div>
                </div>
                <div class="watch-side">
                  <h4>Watch object với deep (✅ Đúng)</h4>
                  <input v-model="watchDeepUser.name" type="text" placeholder="Tên" class="demo-input" />
                  <div class="watch-logs">
                    <h5>Logs:</h5>
                    <ul>
                      <li v-for="(log, index) in watchDeepLogs" :key="index">{{ log }}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="demo-section summary-box-quick">
          <h3>📝 Tổng kết siêu ngắn gọn</h3>
          <div class="quick-summary-grid">
            <div class="quick-summary-card no-getter">
              <h4>✔ Không cần getter khi:</h4>
              <div class="summary-examples">
                <div class="example-item">
                  <strong>ref</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(counter, ...)</code></pre>
                  </div>
                </div>
                <div class="example-item">
                  <strong>computed</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(fullName, ...)</code></pre>
                  </div>
                </div>
                <div class="example-item">
                  <strong>reactive object (với deep)</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(user, ..., { deep: true })</code></pre>
                  </div>
                </div>
              </div>
            </div>

            <div class="quick-summary-card need-getter">
              <h4>✔ Cần getter khi:</h4>
              <div class="summary-examples">
                <div class="example-item">
                  <strong>Theo dõi reactive property</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(() => user.value.name, ...)</code></pre>
                  </div>
                </div>
                <div class="example-item">
                  <strong>Theo dõi nhiều biến</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch([() => a.value, () => b.value], ...)</code></pre>
                  </div>
                </div>
                <div class="example-item">
                  <strong>Theo dõi biểu thức</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(() => a.value + b.value, ...)</code></pre>
                  </div>
                </div>
                <div class="example-item">
                  <strong>Theo dõi object/array tạo mới mỗi lần</strong>
                  <div class="code-example" v-pre>
                    <pre><code>watch(() => ({ ...user.value }), ...)</code></pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="quick-note-box">
            <h4>💡 Quy tắc vàng:</h4>
            <p>
              <strong>Nếu source là reactive reference (ref, computed, reactive) → Dùng trực tiếp</strong><br/>
              <strong>Nếu source là property/expression từ reactive → Dùng getter function</strong>
            </p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>📋 Watch Options</h3>
        <div class="options-explanation">
          <p>
            <strong>Watch</strong> có nhiều options để kiểm soát cách nó hoạt động. 
            Các options quan trọng nhất là <code>immediate</code>, <code>deep</code>, và <code>flush</code>.
          </p>
        </div>

        <div class="options-grid">
          <div class="option-card">
            <h4>1. immediate</h4>
            <p>Chạy callback ngay lập tức khi watch được tạo, không đợi giá trị thay đổi</p>
            <div class="code-example" v-pre>
              <pre><code>watch(
  searchQuery,
  (newValue, oldValue) => {
    console.log('Query:', newValue)
  },
  { immediate: true }  // Chạy ngay khi component mount
)

// immediate: false (mặc định) - Chỉ chạy khi giá trị thay đổi
// immediate: true - Chạy ngay khi watch được tạo</code></pre>
            </div>
            <div class="interactive-demo">
              <div class="demo-controls">
                <input v-model="immediateWatchValue" type="text" placeholder="Nhập text..." class="demo-input" />
              </div>
              <div class="result-box">
                <p><strong>Giá trị:</strong> {{ immediateWatchValue || '(trống)' }}</p>
                <div class="watch-logs">
                  <h4>Watch Logs (immediate: true):</h4>
                  <ul>
                    <li v-for="(log, index) in immediateWatchLogs" :key="index">{{ log }}</li>
                  </ul>
                  <p class="note">💡 Log đầu tiên xuất hiện ngay khi component mount!</p>
                </div>
              </div>
            </div>
          </div>

          <div class="option-card">
            <h4>2. deep</h4>
            <p>Watch sâu vào các thuộc tính bên trong object/array, không chỉ reference</p>
            <div class="code-example" v-pre>
              <pre><code>const user = ref({ name: 'John', age: 25 })

// deep: false (mặc định) - Chỉ watch reference
watch(user, (newValue) => {
  console.log('User changed')
}, { deep: false })
// ❌ Không trigger khi user.value.name thay đổi

// deep: true - Watch tất cả properties
watch(user, (newValue) => {
  console.log('User changed:', newValue)
}, { deep: true })
// ✅ Trigger khi user.value.name hoặc user.value.age thay đổi</code></pre>
            </div>
            <div class="interactive-demo">
              <div class="demo-controls">
                <input v-model="deepWatchUser.name" type="text" placeholder="Tên" class="demo-input" />
                <input v-model.number="deepWatchUser.age" type="number" placeholder="Tuổi" class="demo-input" />
              </div>
              <div class="result-box">
                <p><strong>User:</strong> {{ deepWatchUser.name }}, {{ deepWatchUser.age }} tuổi</p>
                <div class="watch-logs">
                  <h4>Watch Logs (deep: true):</h4>
                  <ul>
                    <li v-for="(log, index) in deepWatchLogs" :key="index">{{ log }}</li>
                  </ul>
                  <p class="note">💡 Watch trigger khi bất kỳ property nào thay đổi!</p>
                </div>
              </div>
            </div>
          </div>

          <div class="option-card">
            <h4>3. flush</h4>
            <p>Kiểm soát thời điểm callback được gọi trong update cycle</p>
            <div class="code-example" v-pre>
              <pre><code>// flush: 'pre' (mặc định) - Trước khi component update
watch(count, () => {
  console.log('Before update')
}, { flush: 'pre' })

// flush: 'post' - Sau khi component update
watch(count, () => {
  console.log('After update')
}, { flush: 'post' })

// flush: 'sync' - Đồng bộ, ngay lập tức (hiếm khi dùng)
watch(count, () => {
  console.log('Sync')
}, { flush: 'sync' })</code></pre>
            </div>
          </div>

          <div class="option-card">
            <h4>4. onTrack & onTrigger (Debug)</h4>
            <p>Callbacks để debug, theo dõi khi dependency được track hoặc trigger</p>
            <div class="code-example" v-pre>
              <pre><code>watch(
  count,
  (newValue) => {
    console.log('Count changed:', newValue)
  },
  {
    onTrack(e) {
      // Khi dependency được track lần đầu
      console.log('Dependency tracked:', e)
    },
    onTrigger(e) {
      // Khi watch callback được trigger
      console.log('Watch triggered:', e)
    }
  }
)</code></pre>
            </div>
          </div>
        </div>

        <div class="demo-section">
          <h3>Ví dụ: Tất cả options kết hợp</h3>
          <div class="code-example" v-pre>
            <pre><code>watch(
  () => user.value.name,  // Source: getter function
  (newValue, oldValue) => {  // Callback
    console.log(`Name changed: ${oldValue} → ${newValue}`)
    // Có thể gọi API, update state, etc.
  },
  {
    immediate: true,   // Chạy ngay khi watch được tạo
    deep: false,       // Không cần vì đã dùng getter function
    flush: 'post'     // Chạy sau khi component update
  }
)</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- WatchEffect -->
    <div class="section">
      <h2>⚡ WatchEffect</h2>
      
      <div class="explanation-box">
        <h3>WatchEffect là gì?</h3>
        <p>
          <strong>WatchEffect</strong> là phiên bản tự động của watch. Nó tự động track tất cả reactive dependencies 
          được sử dụng trong callback và chạy lại khi bất kỳ dependency nào thay đổi.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Auto-tracking</strong> - Tự động track dependencies</li>
          <li>✅ <strong>Immediate</strong> - Chạy ngay khi được tạo</li>
          <li>✅ <strong>No source</strong> - Không cần chỉ định source</li>
          <li>⚠️ <strong>Không có oldValue</strong> - Chỉ có newValue</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 1: WatchEffect cơ bản</h3>
        <div class="code-example" v-pre>
          <pre><code>import { watchEffect } from 'vue'

const count = ref(0)
const multiplier = ref(2)

// WatchEffect tự động track count và multiplier
watchEffect(() => {
  console.log(`Count * Multiplier = ${count.value * multiplier.value}`)
  // Tự động chạy lại khi count hoặc multiplier thay đổi
})

// Không cần chỉ định source như watch!
// WatchEffect tự động biết cần track gì</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>
              Count:
              <input v-model.number="watchEffectCount" type="number" class="demo-input" />
            </label>
            <label>
              Multiplier:
              <input v-model.number="watchEffectMultiplier" type="number" class="demo-input" />
            </label>
          </div>
          <div class="result-box">
            <p><strong>Kết quả:</strong> {{ watchEffectCount }} × {{ watchEffectMultiplier }} = {{ watchEffectCount * watchEffectMultiplier }}</p>
            <div class="watch-logs">
              <h4>WatchEffect Logs:</h4>
              <ul>
                <li v-for="(log, index) in watchEffectLogs" :key="index">{{ log }}</li>
              </ul>
              <p class="note">💡 WatchEffect tự động track cả count và multiplier!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>So sánh: Watch vs WatchEffect</h3>
        <div class="comparison-table-section">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Tính năng</th>
                <th>Watch</th>
                <th>WatchEffect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Source</strong></td>
                <td>Cần chỉ định rõ ràng</td>
                <td>Tự động track</td>
              </tr>
              <tr>
                <td><strong>Old Value</strong></td>
                <td>✅ Có</td>
                <td>❌ Không</td>
              </tr>
              <tr>
                <td><strong>Immediate</strong></td>
                <td>Tùy chọn (option)</td>
                <td>Mặc định (luôn chạy ngay)</td>
              </tr>
              <tr>
                <td><strong>Lazy</strong></td>
                <td>Có thể (immediate: false)</td>
                <td>Không (luôn chạy ngay)</td>
              </tr>
              <tr>
                <td><strong>Khi nào dùng</strong></td>
                <td>Watch một source cụ thể</td>
                <td>Watch nhiều sources, cleanup</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="demo-section">
        <h3>📋 WatchEffect Options</h3>
        <div class="options-grid">
          <div class="option-card">
            <h4>1. flush</h4>
            <p>Kiểm soát thời điểm callback được gọi</p>
            <div class="code-example" v-pre>
              <pre><code>watchEffect(
  () => {
    console.log('Effect running')
  },
  {
    flush: 'pre'   // 'pre' (mặc định) hoặc 'post' hoặc 'sync'
  }
)</code></pre>
            </div>
          </div>

          <div class="option-card">
            <h4>2. onTrack & onTrigger</h4>
            <p>Debug callbacks để theo dõi dependencies</p>
            <div class="code-example" v-pre>
              <pre><code>watchEffect(
  () => {
    console.log(count.value)
  },
  {
    onTrack(e) {
      console.log('Dependency tracked:', e)
    },
    onTrigger(e) {
      console.log('Effect triggered:', e)
    }
  }
)</code></pre>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: WatchEffect với Cleanup</h3>
        <p>
          WatchEffect có thể return một cleanup function để dọn dẹp khi effect chạy lại hoặc component unmount.
        </p>
        <div class="code-example" v-pre>
          <pre><code>watchEffect((onCleanup) => {
  const timer = setInterval(() => {
    console.log('Timer tick')
  }, 1000)

  // Cleanup function - chạy trước khi effect chạy lại hoặc unmount
  onCleanup(() => {
    clearInterval(timer)
    console.log('Timer cleared')
  })
})</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <button @click="toggleWatchEffectTimer" class="btn btn-primary">
              {{ watchEffectTimerActive ? 'Dừng' : 'Bắt đầu' }} Timer
            </button>
          </div>
          <div class="result-box">
            <p><strong>Timer Status:</strong> {{ watchEffectTimerActive ? 'Đang chạy' : 'Đã dừng' }}</p>
            <div class="watch-logs">
              <h4>WatchEffect Timer Logs:</h4>
              <ul>
                <li v-for="(log, index) in watchEffectTimerLogs" :key="index">{{ log }}</li>
              </ul>
              <p class="note">💡 Cleanup function tự động chạy khi timer bị dừng!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 3: WatchEffect với API call</h3>
        <div class="code-example" v-pre>
          <pre><code>const userId = ref(1)
const userData = ref(null)

watchEffect(async () => {
  // Tự động track userId
  const id = userId.value
  
  // Cleanup: Hủy request nếu userId thay đổi trước khi response về
  const controller = new AbortController()
  
  onCleanup(() => {
    controller.abort()
  })
  
  try {
    const response = await fetch(`/api/users/${id}`, {
      signal: controller.signal
    })
    userData.value = await response.json()
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('Error:', error)
    }
  }
})</code></pre>
        </div>
      </div>
    </div>

    <!-- Methods -->
    <div class="section">
      <h2>🔧 Methods</h2>
      
      <div class="explanation-box">
        <h3>Methods là gì?</h3>
        <p>
          <strong>Methods</strong> là các hàm thông thường trong component. 
          Khác với computed, methods chạy mỗi lần được gọi và không được cache.
        </p>
        <ul class="feature-list">
          <li>✅ <strong>Không cached</strong> - Chạy mỗi lần được gọi</li>
          <li>✅ <strong>Event handlers</strong> - Xử lý sự kiện người dùng</li>
          <li>✅ <strong>Side effects</strong> - Có thể thay đổi state</li>
          <li>⚠️ <strong>Không reactive</strong> - Không tự động cập nhật</li>
        </ul>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 1: Methods đơn giản</h3>
        <div class="code-example">
          <pre><code>const count = ref(0)

// Methods
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="counter-demo">
            <h4>Counter: {{ count }}</h4>
            <div class="button-group">
              <button @click="increment" class="btn btn-success">+ Tăng</button>
              <button @click="decrement" class="btn btn-danger">- Giảm</button>
              <button @click="reset" class="btn btn-secondary">Reset</button>
            </div>
            <p class="note">💡 Methods chạy mỗi lần bạn click!</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Bài toán: Form validation và submit</h3>
        <div class="problem-box">
          <p><strong>Yêu cầu:</strong> Validate form và submit khi hợp lệ.</p>
        </div>
        <div class="interactive-demo">
          <div class="form-demo">
            <div class="form-group">
              <label>Email:</label>
              <input 
                v-model="form.email" 
                type="email" 
                placeholder="email@example.com"
                class="demo-input"
                :class="{ 'error': errors.email }"
              />
              <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
            </div>
            <div class="form-group">
              <label>Mật khẩu:</label>
              <input 
                v-model="form.password" 
                type="password" 
                placeholder="Tối thiểu 6 ký tự"
                class="demo-input"
                :class="{ 'error': errors.password }"
              />
              <span v-if="errors.password" class="error-text">{{ errors.password }}</span>
            </div>
            <div class="form-group">
              <label>Xác nhận mật khẩu:</label>
              <input 
                v-model="form.confirmPassword" 
                type="password"
                class="demo-input"
                :class="{ 'error': errors.confirmPassword }"
              />
              <span v-if="errors.confirmPassword" class="error-text">{{ errors.confirmPassword }}</span>
            </div>
            <button @click="validateAndSubmit" class="btn btn-primary">Đăng ký</button>
          </div>
          <div class="result-box" v-if="submitResult">
            <p :class="submitResult.success ? 'success' : 'error'">
              {{ submitResult.message }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- So sánh -->
    <div class="section">
      <h2>⚖️ So sánh Computed vs Watch vs Methods</h2>
      
      <div class="comparison-table-section">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tính năng</th>
            <th>Computed</th>
            <th>Watch</th>
            <th>WatchEffect</th>
            <th>Methods</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mục đích</strong></td>
              <td>Tính toán giá trị</td>
              <td>Thực hiện side effects</td>
              <td>Thực hiện side effects (auto-track)</td>
              <td>Xử lý logic, events</td>
            </tr>
            <tr>
              <td><strong>Cached</strong></td>
              <td>✅ Có</td>
              <td>❌ Không</td>
              <td>❌ Không</td>
              <td>❌ Không</td>
            </tr>
            <tr>
              <td><strong>Return value</strong></td>
              <td>✅ Có</td>
              <td>❌ Không</td>
              <td>❌ Không</td>
              <td>✅ Có thể</td>
            </tr>
            <tr>
              <td><strong>Reactive</strong></td>
              <td>✅ Tự động</td>
              <td>✅ Tự động</td>
              <td>✅ Tự động</td>
              <td>❌ Không</td>
            </tr>
            <tr>
              <td><strong>Source</strong></td>
              <td>Tự động từ dependencies</td>
              <td>Cần chỉ định rõ</td>
              <td>Tự động track</td>
              <td>Không áp dụng</td>
            </tr>
            <tr>
              <td><strong>Immediate</strong></td>
              <td>N/A</td>
              <td>Tùy chọn</td>
              <td>Mặc định (luôn)</td>
              <td>N/A</td>
            </tr>
            <tr>
              <td><strong>Old Value</strong></td>
              <td>N/A</td>
              <td>✅ Có</td>
              <td>❌ Không</td>
              <td>N/A</td>
            </tr>
            <tr>
              <td><strong>Async</strong></td>
              <td>❌ Không</td>
              <td>✅ Có thể</td>
              <td>✅ Có thể</td>
              <td>✅ Có thể</td>
            </tr>
            <tr>
              <td><strong>Khi nào dùng</strong></td>
              <td>Tính toán từ data</td>
              <td>Watch source cụ thể</td>
              <td>Watch nhiều sources, cleanup</td>
              <td>Event handlers</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="when-to-use">
        <h3>🎯 Khi nào dùng gì?</h3>
        <div class="use-cases-grid">
          <div class="use-case-card">
            <h4>Dùng <code>computed</code> khi:</h4>
            <ul>
              <li>✅ Cần tính toán giá trị từ reactive data</li>
              <li>✅ Cần hiển thị giá trị đã xử lý trong template</li>
              <li>✅ Muốn cache kết quả để tối ưu hiệu năng</li>
              <li>✅ Giá trị phụ thuộc vào nhiều reactive sources</li>
            </ul>
          </div>
          <div class="use-case-card">
            <h4>Dùng <code>watch</code> khi:</h4>
            <ul>
              <li>✅ Cần thực hiện side effects khi data thay đổi</li>
              <li>✅ Cần gọi API khi data thay đổi</li>
              <li>✅ Cần log, debug khi data thay đổi</li>
              <li>✅ Cần thực hiện async operations</li>
            </ul>
          </div>
          <div class="use-case-card">
            <h4>Dùng <code>watchEffect</code> khi:</h4>
            <ul>
              <li>✅ Cần watch nhiều reactive sources</li>
              <li>✅ Cần cleanup function (timer, subscription)</li>
              <li>✅ Không cần oldValue</li>
              <li>✅ Muốn tự động track dependencies</li>
            </ul>
          </div>
          <div class="use-case-card">
            <h4>Dùng <code>methods</code> khi:</h4>
            <ul>
              <li>✅ Xử lý sự kiện từ người dùng (click, submit)</li>
              <li>✅ Cần gọi hàm nhiều lần với kết quả khác nhau</li>
              <li>✅ Không cần cache kết quả</li>
              <li>✅ Cần truyền parameters</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Bài toán tổng hợp -->
    <div class="section">
      <h2>🎓 Bài toán tổng hợp: Shopping Cart</h2>
      <div class="problem-box">
        <p><strong>Yêu cầu:</strong> Xây dựng giỏ hàng với:</p>
        <ul>
          <li>Computed: Tính tổng tiền, số lượng sản phẩm</li>
          <li>Watch: Tự động lưu vào localStorage khi giỏ hàng thay đổi</li>
          <li>Methods: Thêm/xóa sản phẩm, clear cart</li>
        </ul>
      </div>

      <div class="interactive-demo">
        <div class="shopping-cart">
          <div class="cart-header">
            <h3>Giỏ hàng ({{ totalItems }} sản phẩm)</h3>
            <button @click="clearCart" class="btn btn-danger btn-small">Xóa tất cả</button>
          </div>
          
          <div class="products-list">
            <div v-for="product in availableProducts" :key="product.id" class="product-card">
              <div class="product-info">
                <strong>{{ product.name }}</strong>
                <p>{{ formatPrice(product.price) }} VNĐ</p>
              </div>
              <button @click="addToCart(product)" class="btn btn-primary btn-small">
                Thêm vào giỏ
              </button>
            </div>
          </div>

          <div class="cart-items" v-if="cart.length > 0">
            <h4>Sản phẩm trong giỏ:</h4>
            <div v-for="(item, index) in cart" :key="index" class="cart-item-row">
              <span>{{ item.name }} x {{ item.quantity }}</span>
              <div class="item-actions">
                <button @click="updateQuantity(index, item.quantity - 1)" class="btn btn-small">-</button>
                <span class="quantity">{{ item.quantity }}</span>
                <button @click="updateQuantity(index, item.quantity + 1)" class="btn btn-small">+</button>
                <button @click="removeFromCart(index)" class="btn btn-danger btn-small">Xóa</button>
              </div>
            </div>
          </div>

          <div class="cart-summary">
            <div class="summary-row">
              <span>Tổng số lượng:</span>
              <strong>{{ totalItems }} sản phẩm</strong>
            </div>
            <div class="summary-row">
              <span>Tổng tiền:</span>
              <strong>{{ formatPrice(totalPrice) }} VNĐ</strong>
            </div>
            <div class="summary-row">
              <span>Trạng thái:</span>
              <strong :class="cartStatus.class">{{ cartStatus.text }}</strong>
            </div>
            <p class="note">💡 Tổng số lượng và tổng tiền là computed. Watch tự động lưu vào localStorage!</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>Computed</h3>
          <p>Dùng để tính toán giá trị từ reactive data. Có cache, tự động cập nhật.</p>
        </div>
        <div class="summary-item">
          <h3>Watch</h3>
          <p>Dùng để thực hiện side effects khi data thay đổi. Không cache, có thể async.</p>
        </div>
        <div class="summary-item">
          <h3>WatchEffect</h3>
          <p>Dùng để thực hiện side effects với auto-tracking. Chạy ngay, có cleanup.</p>
        </div>
        <div class="summary-item">
          <h3>Methods</h3>
          <p>Dùng để xử lý logic, events. Không cache, chạy mỗi lần được gọi.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, watchEffect } from 'vue'

// ========== COMPUTED EXAMPLES ==========

// Ví dụ 1: Full name
const firstName = ref('Nguyễn')
const lastName = ref('Văn A')
const fullName = computed(() => `${firstName.value} ${lastName.value}`)

// Ví dụ 2: Todos filter
const todos = ref([
  { id: 1, text: 'Học Vue', completed: true },
  { id: 2, text: 'Làm bài tập', completed: false },
  { id: 3, text: 'Thực hành', completed: true }
])
const completedTodos = computed(() => todos.value.filter(todo => todo.completed))

// Bài toán: Shopping cart
interface CartItem {
  name: string
  price: number
  quantity: number
}

const cartItems = ref<CartItem[]>([
  { name: 'Laptop', price: 15000000, quantity: 1 },
  { name: 'Mouse', price: 200000, quantity: 2 }
])

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const vat = computed(() => subtotal.value * 0.1)

const total = computed(() => subtotal.value + vat.value)

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN').format(price)
}

const removeItem = (index: number) => {
  cartItems.value.splice(index, 1)
}

// Writable computed example
const writableFirstName = ref('Nguyễn')
const writableLastName = ref('Văn A')
const writableFullName = computed({
  get() {
    return `${writableFirstName.value} ${writableLastName.value}`
  },
  set(newValue: string) {
    const parts = newValue.split(' ')
    writableFirstName.value = parts[0] || ''
    writableLastName.value = parts.slice(1).join(' ') || ''
  }
})

// ========== WATCH EXAMPLES ==========

// Ví dụ 1: Search query
const searchQuery = ref('')
const watchLogs = ref<string[]>([])

watch(searchQuery, (newValue, oldValue) => {
  const log = `[${new Date().toLocaleTimeString()}] Query thay đổi: "${oldValue}" → "${newValue}"`
  watchLogs.value.unshift(log)
  if (watchLogs.value.length > 5) watchLogs.value.pop()
})

// Ví dụ 2: User watch
const user = ref({ name: 'Nguyễn Văn A', age: 25 })
const userWatchLogs = ref<string[]>([])

watch(
  () => user.value.name,
  (newValue, oldValue) => {
    const log = `[${new Date().toLocaleTimeString()}] Tên thay đổi: "${oldValue}" → "${newValue}"`
    userWatchLogs.value.unshift(log)
    if (userWatchLogs.value.length > 5) userWatchLogs.value.pop()
  },
  { immediate: true }
)

// Bài toán: Auto-save form
const formData = ref({
  title: '',
  content: ''
})

const saveStatus = ref({ text: 'Chưa lưu', class: 'info' })
const autoSaveLogs = ref<string[]>([])

let saveTimeout: ReturnType<typeof setTimeout> | null = null

watch(
  () => [formData.value.title, formData.value.content],
  () => {
    if (saveTimeout) clearTimeout(saveTimeout)
    
    saveStatus.value = { text: 'Đang lưu...', class: 'warning' }
    
    saveTimeout = setTimeout(() => {
      // Giả lập API call
      const log = `[${new Date().toLocaleTimeString()}] Đã lưu: "${formData.value.title}"`
      autoSaveLogs.value.unshift(log)
      if (autoSaveLogs.value.length > 5) autoSaveLogs.value.pop()
      
      saveStatus.value = { text: 'Đã lưu tự động', class: 'success' }
      
      setTimeout(() => {
        saveStatus.value = { text: 'Sẵn sàng', class: 'info' }
      }, 2000)
    }, 1000)
  },
  { deep: true }
)

// Watch với immediate option
const immediateWatchValue = ref('')
const immediateWatchLogs = ref<string[]>([])

watch(
  immediateWatchValue,
  (newValue, oldValue) => {
    const log = `[${new Date().toLocaleTimeString()}] Value: "${oldValue || '(empty)'}" → "${newValue || '(empty)'}"`
    immediateWatchLogs.value.unshift(log)
    if (immediateWatchLogs.value.length > 5) immediateWatchLogs.value.pop()
  },
  { immediate: true }  // Chạy ngay khi component mount
)

// Watch với deep option
const deepWatchUser = ref({ name: 'Nguyễn Văn A', age: 25 })
const deepWatchLogs = ref<string[]>([])

watch(
  deepWatchUser,
  (newValue) => {
    const log = `[${new Date().toLocaleTimeString()}] User changed: ${newValue.name}, ${newValue.age} tuổi`
    deepWatchLogs.value.unshift(log)
    if (deepWatchLogs.value.length > 5) deepWatchLogs.value.pop()
  },
  { deep: true }  // Watch sâu vào properties
)

// Watch với getter function vs deep - So sánh
const watchGetterUser = ref({ name: 'John', age: 25 })
const watchGetterLogs = ref<string[]>([])

watch(
  () => watchGetterUser.value.name,  // Getter function - chỉ watch name
  (newValue, oldValue) => {
    const log = `[${new Date().toLocaleTimeString()}] Name changed: "${oldValue}" → "${newValue}" (getter function)`
    watchGetterLogs.value.unshift(log)
    if (watchGetterLogs.value.length > 5) watchGetterLogs.value.pop()
  }
)

const watchDeepUser = ref({ name: 'Jane', age: 30 })
const watchDeepLogs = ref<string[]>([])

watch(
  watchDeepUser,  // Watch toàn bộ object
  (newValue) => {
    const log = `[${new Date().toLocaleTimeString()}] User changed: ${newValue.name}, ${newValue.age} (deep watch)`
    watchDeepLogs.value.unshift(log)
    if (watchDeepLogs.value.length > 5) watchDeepLogs.value.pop()
  },
  { deep: true }  // Watch tất cả properties
)

// ========== WATCHEFFECT EXAMPLES ==========

// WatchEffect cơ bản
const watchEffectCount = ref(0)
const watchEffectMultiplier = ref(2)
const watchEffectLogs = ref<string[]>([])

watchEffect(() => {
  const result = watchEffectCount.value * watchEffectMultiplier.value
  const log = `[${new Date().toLocaleTimeString()}] ${watchEffectCount.value} × ${watchEffectMultiplier.value} = ${result}`
  watchEffectLogs.value.unshift(log)
  if (watchEffectLogs.value.length > 5) watchEffectLogs.value.pop()
})

// WatchEffect với cleanup (Timer)
const watchEffectTimerActive = ref(false)
const watchEffectTimerLogs = ref<string[]>([])
let watchEffectTimer: ReturnType<typeof setInterval> | null = null
let watchEffectStop: (() => void) | null = null

const toggleWatchEffectTimer = () => {
  if (watchEffectTimerActive.value) {
    // Dừng timer
    if (watchEffectStop) {
      watchEffectStop()
      watchEffectStop = null
    }
    watchEffectTimerActive.value = false
    watchEffectTimerLogs.value.unshift(`[${new Date().toLocaleTimeString()}] Timer stopped`)
  } else {
    // Bắt đầu timer
    watchEffectTimerActive.value = true
    watchEffectTimerLogs.value.unshift(`[${new Date().toLocaleTimeString()}] Timer started`)
    
    watchEffectStop = watchEffect((onCleanup) => {
      if (watchEffectTimerActive.value) {
        watchEffectTimer = setInterval(() => {
          const log = `[${new Date().toLocaleTimeString()}] Timer tick`
          watchEffectTimerLogs.value.unshift(log)
          if (watchEffectTimerLogs.value.length > 10) watchEffectTimerLogs.value.pop()
        }, 1000)
        
        onCleanup(() => {
          if (watchEffectTimer) {
            clearInterval(watchEffectTimer)
            watchEffectTimer = null
            watchEffectTimerLogs.value.unshift(`[${new Date().toLocaleTimeString()}] Timer cleaned up`)
          }
        })
      }
    }) || null
  }
}

// ========== METHODS EXAMPLES ==========

// Ví dụ 1: Counter
const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

// Bài toán: Form validation
const form = ref({
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = ref<Record<string, string>>({})
const submitResult = ref<{ success: boolean; message: string } | null>(null)

const validateAndSubmit = () => {
  errors.value = {}
  submitResult.value = null

  // Validate email
  if (!form.value.email) {
    errors.value.email = 'Email là bắt buộc'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Email không hợp lệ'
  }

  // Validate password
  if (!form.value.password) {
    errors.value.password = 'Mật khẩu là bắt buộc'
  } else if (form.value.password.length < 6) {
    errors.value.password = 'Mật khẩu phải có ít nhất 6 ký tự'
  }

  // Validate confirm password
  if (form.value.password !== form.value.confirmPassword) {
    errors.value.confirmPassword = 'Mật khẩu xác nhận không khớp'
  }

  // Submit nếu không có lỗi
  if (Object.keys(errors.value).length === 0) {
    submitResult.value = {
      success: true,
      message: 'Đăng ký thành công!'
    }
    // Reset form
    form.value = { email: '', password: '', confirmPassword: '' }
  } else {
    submitResult.value = {
      success: false,
      message: 'Vui lòng sửa các lỗi ở trên'
    }
  }
}

// ========== BÀI TOÁN TỔNG HỢP ==========

interface Product {
  id: number
  name: string
  price: number
}

const availableProducts: Product[] = [
  { id: 1, name: 'Laptop Dell', price: 15000000 },
  { id: 2, name: 'Mouse Logitech', price: 500000 },
  { id: 3, name: 'Keyboard Mechanical', price: 2000000 },
  { id: 4, name: 'Monitor 27 inch', price: 5000000 }
]

interface CartItemFull {
  id: number
  name: string
  price: number
  quantity: number
}

const cart = ref<CartItemFull[]>([])

// Computed: Tổng số lượng
const totalItems = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

// Computed: Tổng tiền
const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

// Computed: Trạng thái giỏ hàng
const cartStatus = computed(() => {
  if (cart.value.length === 0) {
    return { text: 'Giỏ hàng trống', class: 'warning' }
  } else if (totalPrice.value > 10000000) {
    return { text: 'Đơn hàng lớn - Ưu đãi 10%', class: 'success' }
  } else {
    return { text: 'Bình thường', class: 'info' }
  }
})

// Watch: Auto-save to localStorage
watch(
  cart,
  (newCart) => {
    localStorage.setItem('shopping-cart', JSON.stringify(newCart))
    console.log('Đã lưu giỏ hàng vào localStorage')
  },
  { deep: true }
)

// Load từ localStorage khi mount
const savedCart = localStorage.getItem('shopping-cart')
if (savedCart) {
  try {
    cart.value = JSON.parse(savedCart)
  } catch (e) {
    console.error('Lỗi khi load giỏ hàng từ localStorage')
  }
}

// Methods: Cart operations
const addToCart = (product: Product) => {
  const existingItem = cart.value.find(item => item.id === product.id)
  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    })
  }
}

const removeFromCart = (index: number) => {
  cart.value.splice(index, 1)
}

const updateQuantity = (index: number, newQuantity: number) => {
  if (newQuantity <= 0) {
    removeFromCart(index)
  } else {
    const item = cart.value[index]
    if (item) {
      item.quantity = newQuantity
    }
  }
}

const clearCart = () => {
  if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm?')) {
    cart.value = []
    localStorage.removeItem('shopping-cart')
  }
}
</script>

<style scoped>
.computed-watch-view {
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

.feature-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.feature-list li {
  padding: 0.5rem 0;
  line-height: 1.6;
}

.demo-section {
  margin-top: 2rem;
}

.demo-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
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

.interactive-demo {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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

.demo-input.error {
  border-color: #f44336;
}

.result-box {
  margin-top: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.note {
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
  margin-top: 0.5rem;
}

.problem-box {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  border-left: 4px solid #2196F3;
}

.problem-box p {
  margin: 0.5rem 0;
  font-weight: 500;
}

.problem-box ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.todo-list {
  margin: 1rem 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  margin: 0.25rem 0;
}

.cart-items {
  margin: 1rem 0;
}

.cart-item {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  margin: 0.5rem 0;
  background: #f5f5f5;
  border-radius: 4px;
  align-items: center;
}

.item-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.cart-summary {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 4px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #ddd;
}

.summary-row.total {
  border-bottom: none;
  border-top: 2px solid #42b983;
  margin-top: 0.5rem;
  padding-top: 1rem;
  font-size: 1.2rem;
}

.watch-logs {
  margin-top: 1rem;
  max-height: 200px;
  overflow-y: auto;
}

.watch-logs ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.watch-logs li {
  padding: 0.5rem;
  margin: 0.25rem 0;
  background: white;
  border-radius: 4px;
  font-size: 0.9rem;
  font-family: 'Courier New', monospace;
}

.form-demo {
  margin: 1rem 0;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group textarea {
  min-height: 100px;
  resize: vertical;
}

.error-text {
  color: #f44336;
  font-size: 0.9rem;
  display: block;
  margin-top: 0.25rem;
}

.success {
  color: #4CAF50;
}

.error {
  color: #f44336;
}

.warning {
  color: #FF9800;
}

.info {
  color: #2196F3;
}

.counter-demo {
  text-align: center;
  padding: 1rem;
}

.button-group {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  transition: all 0.3s;
}

.btn-small {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}

.btn-primary {
  background: #42b983;
  color: white;
}

.btn-primary:hover {
  background: #35a372;
}

.btn-success {
  background: #4CAF50;
  color: white;
}

.btn-success:hover {
  background: #45a049;
}

.btn-danger {
  background: #f44336;
  color: white;
}

.btn-danger:hover {
  background: #da190b;
}

.btn-secondary {
  background: #666;
  color: white;
}

.btn-secondary:hover {
  background: #555;
}

.btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.quantity {
  min-width: 40px;
  text-align: center;
  font-weight: bold;
}

.comparison-table-section {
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

.comparison-table code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.when-to-use {
  margin-top: 2rem;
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

.options-explanation {
  background: #e3f2fd;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  border-left: 4px solid #2196f3;
}

.options-explanation p {
  margin: 0;
  line-height: 1.6;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.option-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
}

.option-card h4 {
  margin-top: 0;
  color: #42b983;
  margin-bottom: 0.5rem;
}

.option-card p {
  margin-bottom: 1rem;
  line-height: 1.6;
  color: #666;
}

.important-section {
  background: #fff3cd;
  border: 2px solid #ffc107;
  margin-top: 2rem;
}

.important-section h3 {
  color: #856404;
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

.key-insight-box .insight-item {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  border-left: 4px solid #42b983;
}

.key-insight-box .insight-item h5 {
  margin-top: 0;
  color: #2c3e50;
}

.key-insight-box .insight-item p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.when-to-use-table {
  margin-top: 1rem;
  overflow-x: auto;
}

.when-to-use-table table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 4px;
}

.when-to-use-table th,
.when-to-use-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.when-to-use-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.when-to-use-table tr:hover {
  background: #f5f5f5;
}

.when-to-use-table code {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.85rem;
}

.watch-comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.watch-side {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #42b983;
}

.watch-side h4 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1rem;
}

.summary-box-quick {
  margin-top: 2rem;
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  border: 2px solid #42b983;
}

.summary-box-quick h3 {
  margin-top: 0;
  color: #2c3e50;
  text-align: center;
}

.quick-summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.quick-summary-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.quick-summary-card.no-getter {
  border-left: 4px solid #4caf50;
}

.quick-summary-card.need-getter {
  border-left: 4px solid #2196f3;
}

.quick-summary-card h4 {
  margin-top: 0;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.summary-examples {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.example-item {
  padding: 0.75rem;
  background: #f9f9f9;
  border-radius: 4px;
}

.example-item strong {
  display: block;
  margin-bottom: 0.5rem;
  color: #42b983;
  font-size: 0.9rem;
}

.example-item .code-example {
  margin: 0.5rem 0 0 0;
  padding: 0.5rem;
  background: #2c3e50;
}

.example-item .code-example pre {
  margin: 0;
}

.example-item .code-example code {
  font-size: 0.85rem;
}

.quick-note-box {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #fff3cd;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}

.quick-note-box h4 {
  margin-top: 0;
  color: #856404;
}

.quick-note-box p {
  margin: 0.5rem 0 0 0;
  line-height: 1.8;
  color: #856404;
}

@media (max-width: 768px) {
  .quick-summary-grid,
  .options-grid,
  .comparison-clarification,
  .watch-comparison {
    grid-template-columns: 1fr;
  }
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

.shopping-cart {
  margin-top: 1rem;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #42b983;
}

.products-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.product-card {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.product-info strong {
  display: block;
  margin-bottom: 0.5rem;
}

.cart-item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  margin: 0.5rem 0;
  background: #f5f5f5;
  border-radius: 4px;
}

.item-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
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

