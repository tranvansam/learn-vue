<template>
  <div class="emit-view">
    <h1>📤 Emit trong Vue.js - Hướng dẫn chi tiết</h1>
    <p class="description">
      <strong>Emit</strong> là cách component con gửi sự kiện (events) lên component cha trong Vue. 
      Đây là cơ chế giao tiếp từ con lên cha (child-to-parent communication).
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Emit là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Emit</strong> cho phép component con thông báo cho component cha về các sự kiện xảy ra, 
          như khi user click button, submit form, hoặc thay đổi giá trị. Component cha có thể lắng nghe 
          và xử lý các sự kiện này.
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>📤 Child to Parent</h4>
            <p>Giao tiếp từ con lên cha</p>
          </div>
          <div class="feature-card">
            <h4>🎯 Event-driven</h4>
            <p>Dựa trên sự kiện (event-driven)</p>
          </div>
          <div class="feature-card">
            <h4>📦 Data Passing</h4>
            <p>Có thể truyền dữ liệu kèm event</p>
          </div>
          <div class="feature-card">
            <h4>🔗 v-model Support</h4>
            <p>Hỗ trợ two-way binding với v-model</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cú pháp cơ bản -->
    <div class="section">
      <h2>1️⃣ Cú pháp cơ bản</h2>
      
      <div class="demo-section">
        <h3>Cách 1: TypeScript Interface (Khuyến nghị)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Component Con (Child) --&gt;
&lt;script setup lang="ts"&gt;
// Định nghĩa emits với TypeScript
const emit = defineEmits&lt;{
  click: []
  submit: [data: string]
  update: [id: number, value: string]
}&gt;()

const handleClick = () => {
  emit('click')  // Emit không có dữ liệu
}

const handleSubmit = () => {
  emit('submit', 'Hello from child!')  // Emit với 1 tham số
}

const handleUpdate = () => {
  emit('update', 1, 'new value')  // Emit với nhiều tham số
}
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="handleClick"&gt;Click me&lt;/button&gt;
  &lt;button @click="handleSubmit"&gt;Submit&lt;/button&gt;
  &lt;button @click="handleUpdate"&gt;Update&lt;/button&gt;
&lt;/template&gt;

&lt;!-- Component Cha (Parent) --&gt;
&lt;template&gt;
  &lt;ChildComponent 
    @click="handleClick"
    @submit="handleSubmit"
    @update="handleUpdate"
  /&gt;
&lt;/template&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <EmitDemoBasic 
              @click="handleBasicClick"
              @custom-event="handleCustomEvent"
            />
            <div class="event-log">
              <h4>Event Log:</h4>
              <ul>
                <li v-for="(log, index) in eventLogs" :key="index" :class="log.type">
                  {{ log.message }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 2: Array Syntax (Đơn giản)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa emits dạng array (không có type checking)
const emit = defineEmits(['click', 'submit', 'update'])

const handleClick = () => {
  emit('click')
}
&lt;/script&gt;</code></pre>
        </div>
        <p class="note">⚠️ Lưu ý: Array syntax không có type checking, nên dùng TypeScript syntax khi có thể.</p>
      </div>

      <div class="demo-section">
        <h3>Cách 3: Object Syntax (Runtime Validation)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Object syntax với validation
const emit = defineEmits({
  click: null,  // Không có tham số
  submit: (payload: string) => {
    // Validation function
    return typeof payload === 'string' && payload.length &gt; 0
  }
})

const handleSubmit = (data: string) => {
  if (emit('submit', data)) {
    console.log('Emit thành công')
  } else {
    console.log('Emit thất bại - validation failed')
  }
}
&lt;/script&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Cách đặt tên emit -->
    <div class="section">
      <h2>2️⃣ Cách đặt tên Emit</h2>
      
      <div class="explanation-box">
        <p>
          Tên emit trong Vue nên tuân theo quy ước đặt tên. Vue tự động chuyển đổi tên emit 
          giữa camelCase (JavaScript) và kebab-case (template).
        </p>
      </div>

      <div class="demo-section">
        <h3>Quy ước đặt tên:</h3>
        <div class="naming-grid">
          <div class="naming-card">
            <h4>✅ CamelCase trong Script</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;script setup lang="ts"&gt;
const emit = defineEmits&lt;{
  updateValue: [value: string]
  submitForm: [data: object]
}&gt;()

emit('updateValue', 'test')
emit('submitForm', { name: 'John' })
&lt;/script&gt;</code></pre>
            </div>
          </div>
          <div class="naming-card">
            <h4>✅ Kebab-case trong Template</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;!-- Component Cha --&gt;
&lt;template&gt;
  &lt;ChildComponent 
    @update-value="handleUpdate"
    @submit-form="handleSubmit"
  /&gt;
&lt;/template&gt;</code></pre>
            </div>
          </div>
        </div>
        <p class="note">
          💡 Vue tự động chuyển đổi: <code>updateValue</code> ↔ <code>update-value</code>
        </p>
      </div>

      <div class="demo-section">
        <h3>Các pattern đặt tên phổ biến:</h3>
        <div class="patterns-list">
          <div class="pattern-item">
            <h4>1. Action Pattern</h4>
            <p>Đặt tên theo hành động: <code>click</code>, <code>submit</code>, <code>delete</code>, <code>update</code></p>
            <div class="code-example" v-pre>
              <pre><code>emit('click')
emit('submit', formData)
emit('delete', id)
emit('update', data)</code></pre>
            </div>
          </div>
          <div class="pattern-item">
            <h4>2. update:propName Pattern</h4>
            <p>Dùng cho v-model: <code>update:modelValue</code>, <code>update:firstName</code></p>
            <div class="code-example" v-pre>
              <pre><code>emit('update:modelValue', newValue)
emit('update:firstName', name)
emit('update:count', count)</code></pre>
            </div>
          </div>
          <div class="pattern-item">
            <h4>3. Event:action Pattern</h4>
            <p>Kết hợp event và action: <code>form:submit</code>, <code>modal:close</code></p>
            <div class="code-example" v-pre>
              <pre><code>emit('form:submit', data)
emit('modal:close')
emit('user:update', userData)</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- v-model và update:modelValue -->
    <div class="section important-section">
      <h2>3️⃣ Tại sao <code>update:modelValue</code> mapping với v-model?</h2>
      
      <div class="explanation-box">
        <p>
          Đây là một trong những câu hỏi quan trọng nhất về emit! Vue có một quy ước đặc biệt: 
          khi bạn emit event với tên <code>update:modelValue</code>, Vue sẽ tự động map nó với <code>v-model</code>.
        </p>
      </div>

      <div class="demo-section">
        <h3>🔍 Cơ chế hoạt động:</h3>
        <div class="vmodel-explanation">
          <div class="vmodel-step">
            <h4>Bước 1: Component con định nghĩa props và emit</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;script setup lang="ts"&gt;
// Nhận giá trị từ cha
const props = defineProps&lt;{
  modelValue: string
}&gt;()

// Emit để gửi giá trị mới lên cha
const emit = defineEmits&lt;{
  'update:modelValue': [value: string]
}&gt;()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  // Emit với tên đặc biệt 'update:modelValue'
  emit('update:modelValue', target.value)
}
&lt;/script&gt;

&lt;template&gt;
  &lt;input 
    :value="props.modelValue"
    @input="handleInput"
  /&gt;
&lt;/template&gt;</code></pre>
            </div>
          </div>

          <div class="vmodel-step">
            <h4>Bước 2: Component cha sử dụng v-model</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;script setup lang="ts"&gt;
const message = ref('Hello')
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Cú pháp ngắn gọn --&gt;
  &lt;CustomInput v-model="message" /&gt;
  
  &lt;!-- Tương đương với --&gt;
  &lt;CustomInput 
    :model-value="message"
    @update:model-value="message = $event"
  /&gt;
&lt;/template&gt;</code></pre>
            </div>
          </div>

          <div class="vmodel-step">
            <h4>Bước 3: Vue tự động map</h4>
            <div class="mapping-visual">
              <div class="mapping-item">
                <code>v-model="message"</code>
                <span class="arrow">→</span>
                <code>:model-value="message"</code>
              </div>
              <div class="mapping-item">
                <code>@update:model-value="message = $event"</code>
                <span class="arrow">←</span>
                <code>emit('update:modelValue', value)</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>💡 Giải thích chi tiết:</h3>
        <div class="explanation-details">
          <div class="detail-item">
            <h4>1. Quy ước đặt tên:</h4>
            <p>
              Vue quy ước rằng event có tên <code>update:propName</code> sẽ được map với prop <code>propName</code> 
              trong v-model. Mặc định, prop là <code>modelValue</code>.
            </p>
            <div class="code-example" v-pre>
              <pre><code>// Component con
emit('update:modelValue', newValue)

// Component cha
&lt;Component v-model="value" /&gt;
// Tương đương:
&lt;Component 
  :model-value="value"
  @update:model-value="value = $event"
/&gt;</code></pre>
            </div>
          </div>

          <div class="detail-item">
            <h4>2. Tại sao dùng camelCase trong emit nhưng kebab-case trong template?</h4>
            <p>
              Vue tự động chuyển đổi tên giữa camelCase (JavaScript) và kebab-case (HTML). 
              Trong script, bạn dùng <code>update:modelValue</code> (camelCase), 
              nhưng trong template HTML, Vue tự động chuyển thành <code>update:model-value</code> (kebab-case).
            </p>
            <div class="code-example" v-pre>
              <pre><code>// Script (camelCase)
emit('update:modelValue', value)

// Template (kebab-case - Vue tự động chuyển đổi)
@update:model-value="handleUpdate"

// Cả hai đều đúng và tương đương!</code></pre>
            </div>
          </div>

          <div class="detail-item">
            <h4>3. Ví dụ thực tế:</h4>
            <div class="interactive-demo">
              <div class="demo-controls">
                <EmitDemoVModel v-model="vModelValue" />
                <div class="result-box">
                  <p><strong>Giá trị trong component cha:</strong> {{ vModelValue }}</p>
                  <p class="note">💡 Thử nhập text để xem v-model hoạt động!</p>
                </div>
              </div>
            </div>
            <div class="code-example" v-pre>
              <pre><code>&lt;!-- Component Cha --&gt;
&lt;script setup lang="ts"&gt;
const vModelValue = ref('')
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Cú pháp ngắn gọn --&gt;
  &lt;EmitDemoVModel v-model="vModelValue" /&gt;
  
  &lt;!-- Hoặc cú pháp đầy đủ --&gt;
  &lt;EmitDemoVModel 
    :model-value="vModelValue"
    @update:model-value="vModelValue = $event"
  /&gt;
&lt;/template&gt;</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Multiple v-model -->
    <div class="section">
      <h2>4️⃣ Multiple v-model (Vue 3.4+)</h2>
      
      <div class="explanation-box">
        <p>
          Từ Vue 3.4+, bạn có thể sử dụng nhiều v-model trên cùng một component. 
          Mỗi v-model sẽ map với một prop và emit riêng.
        </p>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Multiple v-model</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <EmitDemoMultiple 
              v-model:first-name="firstName"
              v-model:last-name="lastName"
            />
            <div class="result-box">
              <p><strong>First Name:</strong> {{ firstName }}</p>
              <p><strong>Last Name:</strong> {{ lastName }}</p>
              <p><strong>Full Name:</strong> {{ firstName }} {{ lastName }}</p>
            </div>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Component Con --&gt;
&lt;script setup lang="ts"&gt;
const props = defineProps&lt;{
  firstName: string
  lastName: string
}&gt;()

const emit = defineEmits&lt;{
  'update:firstName': [value: string]
  'update:lastName': [value: string]
}&gt;()

const updateFirstName = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:firstName', target.value)
}

const updateLastName = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:lastName', target.value)
}
&lt;/script&gt;

&lt;template&gt;
  &lt;input :value="firstName" @input="updateFirstName" /&gt;
  &lt;input :value="lastName" @input="updateLastName" /&gt;
&lt;/template&gt;

&lt;!-- Component Cha --&gt;
&lt;script setup lang="ts"&gt;
const firstName = ref('')
const lastName = ref('')
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Multiple v-model --&gt;
  &lt;EmitDemoMultiple 
    v-model:first-name="firstName"
    v-model:last-name="lastName"
  /&gt;
  
  &lt;!-- Tương đương với --&gt;
  &lt;EmitDemoMultiple 
    :first-name="firstName"
    @update:first-name="firstName = $event"
    :last-name="lastName"
    @update:last-name="lastName = $event"
  /&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- TypeScript với Emit -->
    <div class="section">
      <h2>5️⃣ TypeScript với Emit</h2>
      
      <div class="explanation-box">
        <p>
          TypeScript cung cấp type safety cho emits, giúp đảm bảo bạn emit đúng số lượng 
          và kiểu dữ liệu của tham số.
        </p>
      </div>

      <div class="demo-section">
        <h3>Cách 1: Interface Definition</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa interface cho emits
interface Emits {
  click: []
  submit: [data: string]
  update: [id: number, value: string]
  error: [message: string, code: number]
}

const emit = defineEmits&lt;Emits&gt;()

// TypeScript sẽ check type khi emit
emit('click')  // ✅ Đúng
emit('submit', 'data')  // ✅ Đúng
emit('update', 1, 'value')  // ✅ Đúng
emit('error', 'message', 500)  // ✅ Đúng

// emit('submit')  // ❌ Lỗi: thiếu tham số
// emit('update', '1', 'value')  // ❌ Lỗi: id phải là number
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 2: Inline Type Definition</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa trực tiếp trong defineEmits
const emit = defineEmits&lt;{
  click: []
  submit: [data: { name: string; email: string }]
  update: [id: number, value: string]
}&gt;()

// Sử dụng với type safety
emit('submit', { name: 'John', email: 'john@example.com' })
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 3: Complex Types</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
interface User {
  id: number
  name: string
  email: string
}

const emit = defineEmits&lt;{
  'user:create': [user: User]
  'user:update': [id: number, user: Partial&lt;User&gt;]
  'user:delete': [id: number]
  'form:submit': [data: Record&lt;string, any&gt;]
}&gt;()

// TypeScript sẽ check type
const user: User = { id: 1, name: 'John', email: 'john@example.com' }
emit('user:create', user)  // ✅ Đúng
emit('user:update', 1, { name: 'Jane' })  // ✅ Đúng
emit('user:delete', 1)  // ✅ Đúng
&lt;/script&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Các lưu ý quan trọng -->
    <div class="section important-notes">
      <h2>⚠️ Các lưu ý quan trọng</h2>
      
      <div class="notes-list">
        <div class="note-item">
          <h4>1. Emit không return giá trị</h4>
          <p>
            Emit chỉ là cách gửi sự kiện lên component cha. Nó không return giá trị. 
            Nếu cần return giá trị, hãy dùng callback function qua props.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ SAI - Emit không return
const result = emit('submit', data)  // result = undefined

// ✅ ĐÚNG - Dùng callback qua props
// Component cha truyền callback
&lt;ChildComponent :on-submit="handleSubmit" /&gt;

// Component con gọi callback
props.onSubmit(data)  // Có thể return giá trị</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>2. Event name case conversion</h4>
          <p>
            Vue tự động chuyển đổi tên event giữa camelCase (script) và kebab-case (template). 
            Bạn có thể dùng cả hai, nhưng nên nhất quán.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Script (camelCase)
emit('updateValue', value)

// Template (kebab-case hoặc camelCase đều được)
@update-value="handleUpdate"  // ✅ Đúng
@updateValue="handleUpdate"   // ✅ Đúng (Vue 3.3+)</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>3. update:propName pattern</h4>
          <p>
            Pattern <code>update:propName</code> là quy ước đặc biệt của Vue để hỗ trợ v-model. 
            Luôn dùng pattern này khi muốn component hỗ trợ v-model.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ✅ ĐÚNG - Hỗ trợ v-model
emit('update:modelValue', value)
emit('update:firstName', name)

// ❌ SAI - Không hỗ trợ v-model
emit('changeModelValue', value)
emit('updateFirstName', name)</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>4. Emit validation (Object Syntax)</h4>
          <p>
            Object syntax cho phép validation, nhưng ít được dùng. 
            Thường dùng TypeScript để check type tại compile-time.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Object syntax với validation
const emit = defineEmits({
  submit: (payload: string) => {
    return typeof payload === 'string' && payload.length &gt; 0
  }
})

// Nếu validation fail, emit trả về false
if (!emit('submit', '')) {
  console.log('Validation failed')
}</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>5. Emit trong template</h4>
          <p>
            Bạn có thể emit trực tiếp trong template bằng <code>$emit</code>, 
            nhưng nên tạo method trong script để code rõ ràng hơn.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ✅ ĐÚNG - Emit trong template
&lt;button @click="$emit('click')"&gt;Click&lt;/button&gt;

// ✅ TỐT HƠN - Tạo method trong script
&lt;script setup lang="ts"&gt;
const emit = defineEmits&lt;{ click: [] }&gt;()
const handleClick = () => emit('click')
&lt;/script&gt;
&lt;template&gt;
  &lt;button @click="handleClick"&gt;Click&lt;/button&gt;
&lt;/template&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- So sánh Props vs Emit -->
    <div class="section">
      <h2>6️⃣ So sánh: Props vs Emit</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Props</th>
              <th>Emit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hướng</strong></td>
              <td>Cha → Con (Parent → Child)</td>
              <td>Con → Cha (Child → Parent)</td>
            </tr>
            <tr>
              <td><strong>Mục đích</strong></td>
              <td>Truyền dữ liệu xuống</td>
              <td>Gửi sự kiện lên</td>
            </tr>
            <tr>
              <td><strong>Read-only</strong></td>
              <td>Có (không thể mutate)</td>
              <td>Không áp dụng</td>
            </tr>
            <tr>
              <td><strong>Reactive</strong></td>
              <td>Có (tự động cập nhật)</td>
              <td>Không (chỉ khi emit)</td>
            </tr>
            <tr>
              <td><strong>v-model</strong></td>
              <td>Nhận qua <code>modelValue</code></td>
              <td>Emit qua <code>update:modelValue</code></td>
            </tr>
            <tr>
              <td><strong>Khi nào dùng</strong></td>
              <td>Truyền dữ liệu, config</td>
              <td>Thông báo sự kiện, thay đổi</td>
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
            <li>Dùng TypeScript interface cho type safety</li>
            <li>Đặt tên emit rõ ràng, mô tả đúng hành động</li>
            <li>Dùng pattern <code>update:propName</code> cho v-model</li>
            <li>Tạo method trong script thay vì emit trực tiếp trong template</li>
            <li>Document emits với JSDoc comments</li>
            <li>Dùng camelCase trong script, kebab-case trong template</li>
            <li>Validate dữ liệu trước khi emit</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Emit quá nhiều events (nên group lại)</li>
            <li>Đặt tên emit không rõ ràng</li>
            <li>Quên định nghĩa emits (mất type safety)</li>
            <li>Emit dữ liệu không cần thiết</li>
            <li>Dùng emit để return giá trị (dùng callback props)</li>
            <li>Emit trong vòng lặp không cần thiết</li>
            <li>Không validate dữ liệu trước khi emit</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Ví dụ thực tế -->
    <div class="section">
      <h2>7️⃣ Ví dụ thực tế</h2>
      
      <div class="demo-section">
        <h3>Ví dụ 1: Counter với Emit</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <p class="counter-display">Giá trị hiện tại: <strong>{{ counter }}</strong></p>
            <CounterButton @increment="handleIncrement" @decrement="handleDecrement" />
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: Form với Validation</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <EmitDemoValidation 
              v-model="validatedValue"
              @validation-error="handleValidationError"
              @validation-success="handleValidationSuccess"
            />
            <div class="result-box">
              <p v-if="validationMessage" :class="validationMessage.type">
                {{ validationMessage.text }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 3: Todo List với nhiều Events</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
        <TodoList 
          :todos="todos" 
          @add="handleAddTodo"
          @delete="handleDeleteTodo"
          @toggle="handleToggleTodo"
        />
          </div>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>Emit là gì?</h3>
          <p>Cách component con gửi sự kiện lên component cha</p>
          <code>emit('eventName', data)</code>
        </div>
        <div class="summary-card">
          <h3>v-model Mapping</h3>
          <p>update:modelValue tự động map với v-model</p>
          <code>emit('update:modelValue', value)</code>
        </div>
        <div class="summary-card">
          <h3>TypeScript</h3>
          <p>Type safety với defineEmits</p>
          <code>defineEmits&lt;{ event: [data: type] }&gt;()</code>
        </div>
        <div class="summary-card">
          <h3>Naming</h3>
          <p>camelCase trong script, kebab-case trong template</p>
          <code>updateValue ↔ update-value</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CounterButton from '../components/CounterButton.vue'
import TodoList from '../components/TodoList.vue'
import EmitDemoBasic from '../components/EmitDemoBasic.vue'
import EmitDemoVModel from '../components/EmitDemoVModel.vue'
import EmitDemoMultiple from '../components/EmitDemoMultiple.vue'
import EmitDemoValidation from '../components/EmitDemoValidation.vue'

// Demo 1: Basic emit
interface EventLog {
  message: string
  type: 'click' | 'custom'
}

const eventLogs = ref<EventLog[]>([])

const handleBasicClick = () => {
  eventLogs.value.push({
    message: `[${new Date().toLocaleTimeString()}] Click event received`,
    type: 'click'
  })
}

const handleCustomEvent = (message: string) => {
  eventLogs.value.push({
    message: `[${new Date().toLocaleTimeString()}] Custom event: ${message}`,
    type: 'custom'
  })
}

// Demo 2: v-model
const vModelValue = ref('')

// Demo 3: Multiple v-model
const firstName = ref('')
const lastName = ref('')

// Demo 4: Counter
const counter = ref(0)

const handleIncrement = () => {
  counter.value++
}

const handleDecrement = () => {
  counter.value--
}

// Demo 5: Validation
const validatedValue = ref(0)
const validationMessage = ref<{ text: string; type: 'error' | 'success' } | null>(null)

const handleValidationError = (message: string) => {
  validationMessage.value = { text: message, type: 'error' }
}

const handleValidationSuccess = () => {
  validationMessage.value = { text: 'Giá trị hợp lệ!', type: 'success' }
}

// Demo 6: Todo List
interface Todo {
  id: number
  text: string
  completed: boolean
}

const todos = ref<Todo[]>([
  { id: 1, text: 'Học Vue.js', completed: false },
  { id: 2, text: 'Làm bài tập', completed: true },
  { id: 3, text: 'Học về Emit', completed: false }
])

const handleAddTodo = (text: string) => {
  const newTodo: Todo = {
    id: Date.now(),
    text,
    completed: false
  }
  todos.value.push(newTodo)
}

const handleDeleteTodo = (id: number) => {
  todos.value = todos.value.filter(todo => todo.id !== id)
}

const handleToggleTodo = (id: number) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}
</script>

<style scoped>
.emit-view {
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

.code-example {
  background: #2c3e50;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 4px;
  margin-top: 1rem;
  overflow-x: auto;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
}

.interactive-demo {
  margin-top: 1rem;
}

.demo-controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.event-log {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #42b983;
}

.event-log h4 {
  margin-top: 0;
  color: #2c3e50;
}

.event-log ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0 0 0;
}

.event-log li {
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  background: white;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
}

.event-log li.click {
  border-left: 3px solid #42b983;
}

.event-log li.custom {
  border-left: 3px solid #2196f3;
}

.note {
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #fff3cd;
  border-radius: 4px;
}

.naming-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.naming-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.naming-card h4 {
  margin-top: 0;
  color: #42b983;
}

.patterns-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.pattern-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.pattern-item h4 {
  margin-top: 0;
  color: #2c3e50;
}

.pattern-item p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.important-section {
  background: #fff3cd;
  border: 2px solid #ffc107;
}

.important-section h2 {
  color: #856404;
}

.vmodel-explanation {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.vmodel-step {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #2196f3;
}

.vmodel-step h4 {
  margin-top: 0;
  color: #1565c0;
}

.mapping-visual {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.mapping-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: white;
  border-radius: 4px;
}

.mapping-item code {
  flex: 1;
  background: #f5f5f5;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.arrow {
  font-size: 1.5rem;
  color: #42b983;
  font-weight: bold;
}

.explanation-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.detail-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.detail-item h4 {
  margin-top: 0;
  color: #2c3e50;
}

.detail-item p {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.result-box {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #42b983;
}

.result-box p {
  margin: 0.5rem 0;
}

.result-box .error {
  color: #e74c3c;
  font-weight: bold;
}

.result-box .success {
  color: #2ecc71;
  font-weight: bold;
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

.comparison-table code {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.85rem;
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

.counter-display {
  font-size: 1.2rem;
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 4px;
}

.counter-display strong {
  color: #42b983;
  font-size: 1.5rem;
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

@media (max-width: 768px) {
  .practices-list,
  .features-grid,
  .naming-grid {
    grid-template-columns: 1fr;
  }
  
  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
