<template>
  <div class="v-model-view">
    <h1>🔗 v-model - Two-way Data Binding</h1>
    <p class="description">
      <strong>v-model</strong> là directive đặc biệt trong Vue, cho phép tạo two-way data binding giữa form input và component state.
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 v-model là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>v-model</strong> là syntactic sugar cho việc bind value và listen event. 
          Nó tự động xử lý việc cập nhật dữ liệu khi người dùng nhập liệu.
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>🔄 Two-way Binding</h4>
            <p>Tự động đồng bộ giữa input và data</p>
          </div>
          <div class="feature-card">
            <h4>📝 Form Handling</h4>
            <p>Xử lý form inputs dễ dàng</p>
          </div>
          <div class="feature-card">
            <h4>🧩 Component Support</h4>
            <p>Hoạt động với custom components</p>
          </div>
          <div class="feature-card">
            <h4>✨ Multiple v-model</h4>
            <p>Vue 3 hỗ trợ nhiều v-model (Vue 3.4+)</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cú pháp cơ bản -->
    <div class="section">
      <h2>📝 Cú pháp cơ bản</h2>
      <div class="code-example" v-pre>
        <pre><code>&lt;!-- Cú pháp --&gt;
&lt;input v-model="message" /&gt;

&lt;!-- Tương đương với --&gt;
&lt;input 
  :value="message" 
  @input="message = $event.target.value" 
/&gt;</code></pre>
      </div>
    </div>

    <!-- v-model với các loại input -->
    <div class="section">
      <h2>🎯 v-model với các loại Input</h2>
      
      <div class="demo-section">
        <h3>1. Text Input</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập tên của bạn:</label>
            <input v-model="textValue" type="text" placeholder="Nhập text..." class="demo-input" />
            <p class="result">Giá trị: <strong>{{ textValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model="textValue" type="text" /&gt;
&lt;p&gt;Giá trị: {{ textValue }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>2. Textarea</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập mô tả:</label>
            <textarea v-model="textareaValue" placeholder="Nhập mô tả..." class="demo-textarea"></textarea>
            <p class="result">Số ký tự: <strong>{{ textareaValue.length }}</strong></p>
            <p class="result">Giá trị: <strong>{{ textareaValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;textarea v-model="textareaValue"&gt;&lt;/textarea&gt;
&lt;p&gt;Số ký tự: {{ textareaValue.length }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>3. Checkbox</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>
              <input v-model="checkboxValue" type="checkbox" />
              Tôi đồng ý với điều khoản
            </label>
            <p class="result">Trạng thái: <strong>{{ checkboxValue ? 'Đã chọn' : 'Chưa chọn' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model="checkboxValue" type="checkbox" /&gt;
&lt;p&gt;Trạng thái: {{ checkboxValue ? 'Đã chọn' : 'Chưa chọn' }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>4. Multiple Checkboxes</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label v-for="option in checkboxOptions" :key="option.value">
              <input 
                type="checkbox" 
                :value="option.value" 
                v-model="selectedCheckboxes" 
              />
              {{ option.label }}
            </label>
            <p class="result">Đã chọn: <strong>{{ selectedCheckboxes.join(', ') || 'Không có' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input 
  type="checkbox" 
  value="vue" 
  v-model="selectedCheckboxes" 
/&gt;
&lt;input 
  type="checkbox" 
  value="react" 
  v-model="selectedCheckboxes" 
/&gt;
&lt;p&gt;Đã chọn: {{ selectedCheckboxes.join(', ') }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>5. Radio Buttons</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label v-for="option in radioOptions" :key="option.value">
              <input 
                type="radio" 
                :value="option.value" 
                v-model="radioValue" 
              />
              {{ option.label }}
            </label>
            <p class="result">Đã chọn: <strong>{{ radioValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input type="radio" value="male" v-model="radioValue" /&gt;
&lt;input type="radio" value="female" v-model="radioValue" /&gt;
&lt;p&gt;Đã chọn: {{ radioValue }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>6. Select Dropdown</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Chọn framework:</label>
            <select v-model="selectValue" class="demo-select">
              <option value="">-- Chọn một --</option>
              <option v-for="option in selectOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <p class="result">Đã chọn: <strong>{{ selectValue || 'Chưa chọn' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;select v-model="selectValue"&gt;
  &lt;option value=""&gt;-- Chọn một --&lt;/option&gt;
  &lt;option value="vue"&gt;Vue.js&lt;/option&gt;
  &lt;option value="react"&gt;React&lt;/option&gt;
&lt;/select&gt;
&lt;p&gt;Đã chọn: {{ selectValue }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>7. Multiple Select</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Chọn nhiều framework (giữ Ctrl/Cmd):</label>
            <select v-model="multiSelectValue" multiple class="demo-select" size="4">
              <option v-for="option in selectOptions" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <p class="result">Đã chọn: <strong>{{ multiSelectValue.join(', ') || 'Không có' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;select v-model="multiSelectValue" multiple&gt;
  &lt;option value="vue"&gt;Vue.js&lt;/option&gt;
  &lt;option value="react"&gt;React&lt;/option&gt;
  &lt;option value="angular"&gt;Angular&lt;/option&gt;
&lt;/select&gt;
&lt;p&gt;Đã chọn: {{ multiSelectValue.join(', ') }}&lt;/p&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>8. Range Slider</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Giá trị: {{ rangeValue }}</label>
            <input 
              v-model.number="rangeValue" 
              type="range" 
              min="0" 
              max="100" 
              step="5"
              class="demo-range"
            />
            <p class="result">Giá trị: <strong>{{ rangeValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input 
  v-model.number="rangeValue" 
  type="range" 
  min="0" 
  max="100" 
/&gt;
&lt;p&gt;Giá trị: {{ rangeValue }}&lt;/p&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- v-model Modifiers -->
    <div class="section">
      <h2>🔧 v-model Modifiers</h2>
      
      <div class="explanation-box">
        <p>
          Modifiers là các modifiers đặc biệt để thay đổi hành vi của v-model.
        </p>
      </div>

      <div class="demo-section">
        <h3>1. .lazy - Cập nhật khi blur</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập text (cập nhật khi blur):</label>
            <input v-model.lazy="lazyValue" type="text" placeholder="Nhập và click ra ngoài..." class="demo-input" />
            <p class="result">Giá trị: <strong>{{ lazyValue }}</strong></p>
            <p class="note">💡 Giá trị chỉ cập nhật khi bạn click ra ngoài input (blur event)</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model.lazy="lazyValue" type="text" /&gt;
&lt;!-- Cập nhật khi blur thay vì input event --&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>2. .number - Chuyển sang số</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập số:</label>
            <input v-model.number="numberValue" type="text" placeholder="Nhập số..." class="demo-input" />
            <p class="result">Giá trị: <strong>{{ numberValue }}</strong> ({{ typeof numberValue }})</p>
            <p class="note">💡 Tự động chuyển string sang number</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model.number="numberValue" type="text" /&gt;
&lt;!-- "123" → 123 (number) --&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>3. .trim - Xóa khoảng trắng</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập text (tự động trim):</label>
            <input v-model.trim="trimValue" type="text" placeholder="Nhập text có khoảng trắng..." class="demo-input" />
            <p class="result">Giá trị: <strong>"{{ trimValue }}"</strong></p>
            <p class="result">Độ dài: <strong>{{ trimValue.length }}</strong></p>
            <p class="note">💡 Tự động xóa khoảng trắng đầu và cuối</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model.trim="trimValue" type="text" /&gt;
&lt;!-- "  hello  " → "hello" --&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>4. Kết hợp nhiều modifiers</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>Nhập số (lazy + number + trim):</label>
            <input 
              v-model.lazy.number.trim="combinedValue" 
              type="text" 
              placeholder="Nhập số..." 
              class="demo-input" 
            />
            <p class="result">Giá trị: <strong>{{ combinedValue }}</strong> ({{ typeof combinedValue }})</p>
            <p class="note">💡 Kết hợp .lazy, .number, và .trim</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;input v-model.lazy.number.trim="combinedValue" type="text" /&gt;
&lt;!-- Kết hợp nhiều modifiers --&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- v-model với Components -->
    <div class="section">
      <h2>🧩 v-model với Components</h2>
      
      <div class="explanation-box">
        <p>
          Bạn có thể sử dụng v-model với custom components. Component con cần emit event <code>update:modelValue</code>.
        </p>
      </div>

      <div class="code-example" v-pre>
        <pre><code>&lt;!-- Parent Component --&gt;
&lt;CustomInput v-model="message" /&gt;

&lt;!-- Tương đương với --&gt;
&lt;CustomInput 
  :modelValue="message" 
  @update:modelValue="message = $event" 
/&gt;</code></pre>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Custom Input Component</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <CustomInput v-model="customInputValue" label="Nhập tên:" />
            <p class="result">Giá trị từ component: <strong>{{ customInputValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;CustomInput v-model="customInputValue" /&gt;

&lt;!-- Child Component (CustomInput.vue) --&gt;
&lt;template&gt;
  &lt;input 
    :value="modelValue" 
    @input="$emit('update:modelValue', $event.target.value)" 
  /&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Custom Checkbox Component</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <CustomCheckbox v-model="customCheckboxValue" label="Tôi đồng ý với điều khoản" />
            <p class="result">Trạng thái: <strong>{{ customCheckboxValue ? 'Đã chọn' : 'Chưa chọn' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;CustomCheckbox v-model="checked" /&gt;

&lt;!-- Child Component --&gt;
&lt;template&gt;
  &lt;label&gt;
    &lt;input 
      type="checkbox" 
      :checked="modelValue" 
      @change="$emit('update:modelValue', $event.target.checked)" 
    /&gt;
    {{ label }}
  &lt;/label&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- defineModel (Vue 3.3+) -->
    <div class="section">
      <h2>🚀 defineModel - Cách mới đơn giản hơn (Vue 3.3+)</h2>
      
      <div class="explanation-box">
        <p>
          Từ <strong>Vue 3.3+</strong>, bạn có thể sử dụng <code>defineModel</code> macro để đơn giản hóa việc tạo v-model cho custom components. 
          Không cần dùng <code>defineProps</code> và <code>defineEmits</code> với <code>update:modelValue</code> nữa!
        </p>
      </div>

      <div class="comparison-box">
        <div class="old-way">
          <h4>❌ Cách cũ (Vue 3.2 trở xuống):</h4>
          <div class="code-example" v-pre>
            <pre><code>&lt;!-- Child Component --&gt;
&lt;template&gt;
  &lt;input 
    :value="modelValue" 
    @input="$emit('update:modelValue', $event.target.value)" 
  /&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps&lt;{
  modelValue: string
}&gt;()

defineEmits&lt;{
  'update:modelValue': [value: string]
}&gt;()
&lt;/script&gt;</code></pre>
          </div>
        </div>
        
        <div class="new-way">
          <h4>✅ Cách mới với defineModel (Vue 3.3+):</h4>
          <div class="code-example" v-pre>
            <pre><code>&lt;!-- Child Component --&gt;
&lt;template&gt;
  &lt;input v-model="model" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
const model = defineModel&lt;string&gt;()
&lt;/script&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Custom Input với defineModel</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ModernInput v-model="modernInputValue" label="Nhập tên (với defineModel):" />
            <p class="result">Giá trị: <strong>{{ modernInputValue }}</strong></p>
            <p class="note">💡 Code ngắn gọn hơn rất nhiều so với cách cũ!</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent Component --&gt;
&lt;ModernInput v-model="value" label="Nhập tên:" /&gt;

&lt;!-- Child Component (ModernInput.vue) --&gt;
&lt;template&gt;
  &lt;input v-model="model" /&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
// Chỉ cần một dòng!
const model = defineModel&lt;string&gt;()
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Custom Checkbox với defineModel</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ModernCheckbox v-model="modernCheckboxValue" label="Tôi đồng ý (với defineModel)" />
            <p class="result">Trạng thái: <strong>{{ modernCheckboxValue ? 'Đã chọn' : 'Chưa chọn' }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent Component --&gt;
&lt;ModernCheckbox v-model="checked" label="Tôi đồng ý" /&gt;

&lt;!-- Child Component (ModernCheckbox.vue) --&gt;
&lt;template&gt;
  &lt;input type="checkbox" v-model="model" /&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
const model = defineModel&lt;boolean&gt;({
  default: false
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>So sánh chi tiết:</h3>
        <div class="comparison-table">
          <table>
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th>Cách cũ (defineProps + defineEmits)</th>
                <th>Cách mới (defineModel)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Số dòng code</strong></td>
                <td>~10 dòng</td>
                <td>1 dòng</td>
              </tr>
              <tr>
                <td><strong>Template</strong></td>
                <td><code>:value + @input + $emit</code></td>
                <td><code>v-model="model"</code></td>
              </tr>
              <tr>
                <td><strong>Script</strong></td>
                <td><code>defineProps + defineEmits</code></td>
                <td><code>defineModel()</code></td>
              </tr>
              <tr>
                <td><strong>Độ phức tạp</strong></td>
                <td>Cao</td>
                <td>Thấp</td>
              </tr>
              <tr>
                <td><strong>Dễ đọc</strong></td>
                <td>Trung bình</td>
                <td>Rất dễ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="demo-section">
        <h3>Lưu ý về defineModel:</h3>
        <div class="notes-list">
          <div class="note-item">
            <h4>✅ Ưu điểm:</h4>
            <ul>
              <li>Code ngắn gọn, dễ đọc hơn rất nhiều</li>
              <li>Không cần nhớ emit <code>update:modelValue</code></li>
              <li>Tự động xử lý prop và emit</li>
              <li>Hỗ trợ modifiers như <code>v-model.trim</code>, <code>v-model.number</code></li>
              <li>Có thể set default value và required</li>
            </ul>
          </div>
          <div class="note-item">
            <h4>⚠️ Lưu ý:</h4>
            <ul>
              <li>Chỉ hoạt động với Vue 3.3+</li>
              <li>Chỉ dùng cho v-model mặc định (modelValue)</li>
              <li>Với named v-model (v-model:name), vẫn cần dùng cách cũ</li>
              <li>Cần compile-time macro support (Vue 3.3+)</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Counter với defineModel và validator</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ModernCounter 
              v-model="counterValue" 
              label="Số lượng sản phẩm:"
              :min="0"
              :max="10"
              :show-info="true"
            />
            <p class="result">Giá trị counter: <strong>{{ counterValue }}</strong></p>
            <p class="note">💡 Component này sử dụng defineModel với validator để giới hạn giá trị từ 0-10</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;ModernCounter v-model="count" :min="0" :max="10" /&gt;

&lt;!-- Child Component (ModernCounter.vue) --&gt;
&lt;script setup lang="ts"&gt;
import { watch } from 'vue'

const props = withDefaults(defineProps&lt;{
  min?: number
  max?: number
}&gt;(), {
  min: 0,
  max: 100
})

const model = defineModel&lt;number&gt;({ default: 0 })

// Xử lý validation với watch (không thể dùng props trong validator)
watch(model, (newValue) => {
  if (newValue < props.min) model.value = props.min
  else if (newValue > props.max) model.value = props.max
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Slider với defineModel</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ModernSlider 
              v-model="sliderValue" 
              label="Độ sáng"
              :min="0"
              :max="100"
              :step="5"
            />
            <p class="result">Giá trị slider: <strong>{{ sliderValue }}</strong></p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;ModernSlider v-model="brightness" :min="0" :max="100" /&gt;

&lt;!-- Child Component --&gt;
&lt;script setup lang="ts"&gt;
const model = defineModel&lt;number&gt;({
  default: 50
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Textarea với defineModel và xử lý logic</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ModernTextarea 
              v-model="textareaModelValue" 
              label="Nhập mô tả (tối đa 100 ký tự):"
              placeholder="Nhập mô tả sản phẩm..."
              :rows="4"
              :max-length="100"
              :show-char-count="true"
            />
            <p class="result">Nội dung: <strong>{{ textareaModelValue }}</strong></p>
            <p class="note">💡 Component tự động giới hạn số ký tự khi vượt quá maxLength</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;ModernTextarea 
  v-model="description" 
  :max-length="100"
  :show-char-count="true"
/&gt;

&lt;!-- Child Component --&gt;
&lt;script setup lang="ts"&gt;
const model = defineModel&lt;string&gt;({ default: '' })

watch(model, (newVal) => {
  if (props.maxLength && newVal.length > props.maxLength) {
    model.value = newVal.slice(0, props.maxLength)
  }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>defineModel với các options khác nhau:</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// 1. Với default value
const model = defineModel&lt;string&gt;({
  default: 'Hello'
})

// 2. Với required
const model = defineModel&lt;string&gt;({
  required: true
})

// 3. Với validator
const model = defineModel&lt;number&gt;({
  default: 0,
  validator: (value) => value >= 0 && value <= 100
})

// 4. Với local state (computed) để xử lý logic
const model = defineModel&lt;string&gt;()
const localValue = computed({
  get: () => model.value,
  set: (val) => {
    // Có thể thêm logic xử lý
    model.value = val.trim().toUpperCase()
  }
})

// 5. Với watch để xử lý side effects
const model = defineModel&lt;string&gt;()
watch(model, (newVal) => {
  console.log('Model changed:', newVal)
  // Xử lý logic khác
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>So sánh: Cách cũ vs defineModel trong thực tế</h3>
        <div class="comparison-box">
          <div class="old-way">
            <h4>❌ Cách cũ - Custom Counter:</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;template&gt;
  &lt;button @click="decrement"&gt;-&lt;/button&gt;
  &lt;input 
    :value="modelValue"
    @input="$emit('update:modelValue', 
      Number($event.target.value))"
  /&gt;
  &lt;button @click="increment"&gt;+&lt;/button&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps&lt;{ modelValue: number }&gt;()
defineEmits&lt;{ 'update:modelValue': [value: number] }&gt;()

const increment = () => {
  emit('update:modelValue', 
    props.modelValue + 1)
}
&lt;/script&gt;</code></pre>
            </div>
          </div>
          
          <div class="new-way">
            <h4>✅ Cách mới với defineModel:</h4>
            <div class="code-example" v-pre>
              <pre><code>&lt;template&gt;
  &lt;button @click="decrement"&gt;-&lt;/button&gt;
  &lt;input v-model.number="model" /&gt;
  &lt;button @click="increment"&gt;+&lt;/button&gt;
&lt;/template&gt;

&lt;script setup&gt;
const model = defineModel&lt;number&gt;()

const increment = () => {
  model.value++  // Đơn giản hơn!
}
&lt;/script&gt;</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Multiple v-model (Vue 3.4+) -->
    <div class="section">
      <h2>✨ Multiple v-model (Vue 3.4+)</h2>
      
      <div class="explanation-box">
        <p>
          Từ Vue 3.4+, bạn có thể sử dụng nhiều v-model trên cùng một component với named models.
        </p>
      </div>

      <div class="code-example" v-pre>
        <pre><code>&lt;!-- Parent Component --&gt;
&lt;UserForm 
  v-model:firstName="firstName"
  v-model:lastName="lastName"
  v-model:email="email"
/&gt;

&lt;!-- Tương đương với --&gt;
&lt;UserForm 
  :firstName="firstName"
  @update:firstName="firstName = $event"
  :lastName="lastName"
  @update:lastName="lastName = $event"
  :email="email"
  @update:email="email = $event"
/&gt;</code></pre>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Form với Multiple v-model</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <UserForm 
              v-model:firstName="formData.firstName"
              v-model:lastName="formData.lastName"
              v-model:email="formData.email"
            />
            <div class="result-box">
              <h4>Dữ liệu form:</h4>
              <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
            </div>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;!-- Parent --&gt;
&lt;UserForm 
  v-model:firstName="formData.firstName"
  v-model:lastName="formData.lastName"
  v-model:email="formData.email"
/&gt;

&lt;!-- Child Component (UserForm.vue) --&gt;
&lt;template&gt;
  &lt;div&gt;
    &lt;input 
      :value="firstName" 
      @input="$emit('update:firstName', $event.target.value)" 
      placeholder="First Name"
    /&gt;
    &lt;input 
      :value="lastName" 
      @input="$emit('update:lastName', $event.target.value)" 
      placeholder="Last Name"
    /&gt;
    &lt;input 
      :value="email" 
      @input="$emit('update:email', $event.target.value)" 
      placeholder="Email"
    /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
defineProps(['firstName', 'lastName', 'email'])
defineEmits(['update:firstName', 'update:lastName', 'update:email'])
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Settings Component với Multiple v-model</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <SettingsPanel 
              v-model:theme="settings.theme"
              v-model:notifications="settings.notifications"
              v-model:language="settings.language"
            />
            <div class="result-box">
              <h4>Cài đặt hiện tại:</h4>
              <pre>{{ JSON.stringify(settings, null, 2) }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- So sánh v-model vs :value + @input -->
    <div class="section">
      <h2>⚖️ So sánh v-model vs :value + @input</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Phương pháp</th>
              <th>Cú pháp</th>
              <th>Ưu điểm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>v-model</strong></td>
              <td><code>&lt;input v-model="value" /&gt;</code></td>
              <td>Ngắn gọn, dễ đọc, tự động xử lý</td>
            </tr>
            <tr>
              <td><strong>:value + @input</strong></td>
              <td><code>&lt;input :value="value" @input="value = $event.target.value" /&gt;</code></td>
              <td>Linh hoạt hơn, có thể xử lý logic phức tạp</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Best Practices -->
    <div class="section">
      <h2>💡 Best Practices</h2>
      
      <div class="tips-grid">
        <div class="tip-card">
          <h4>✅ Nên dùng</h4>
          <ul>
            <li>Form inputs đơn giản</li>
            <li>Two-way binding cơ bản</li>
            <li>Custom components với v-model</li>
            <li>Multiple v-model cho form phức tạp</li>
          </ul>
        </div>
        <div class="tip-card">
          <h4>❌ Tránh</h4>
          <ul>
            <li>Dùng v-model với computed (read-only)</li>
            <li>Mutate props trực tiếp</li>
            <li>Quên emit update:modelValue trong component</li>
            <li>Dùng v-model với v-if cùng lúc (có thể gây lỗi)</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📚 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>v-model cơ bản</h3>
          <p>Two-way binding cho form inputs</p>
        </div>
        <div class="summary-item">
          <h3>Modifiers</h3>
          <p>.lazy, .number, .trim</p>
        </div>
        <div class="summary-item">
          <h3>v-model với Components</h3>
          <p>Emit update:modelValue (cách cũ)</p>
        </div>
        <div class="summary-item">
          <h3>defineModel (Vue 3.3+)</h3>
          <p>Cách mới đơn giản hơn</p>
        </div>
        <div class="summary-item">
          <h3>Multiple v-model</h3>
          <p>v-model:name cho nhiều props</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CustomInput from '../components/CustomInput.vue'
import CustomCheckbox from '../components/CustomCheckbox.vue'
import ModernInput from '../components/ModernInput.vue'
import ModernCheckbox from '../components/ModernCheckbox.vue'
import ModernCounter from '../components/ModernCounter.vue'
import ModernSlider from '../components/ModernSlider.vue'
import ModernTextarea from '../components/ModernTextarea.vue'
import UserForm from '../components/UserForm.vue'
import SettingsPanel from '../components/SettingsPanel.vue'

// Basic inputs
const textValue = ref('')
const textareaValue = ref('')
const checkboxValue = ref(false)
const selectedCheckboxes = ref<string[]>([])
const radioValue = ref('')
const selectValue = ref('')
const multiSelectValue = ref<string[]>([])
const rangeValue = ref(50)

// Modifiers
const lazyValue = ref('')
const numberValue = ref<number | string>('')
const trimValue = ref('')
const combinedValue = ref<number | string>('')

// Component v-model
const customInputValue = ref('')
const customCheckboxValue = ref(false)

// defineModel examples
const modernInputValue = ref('')
const modernCheckboxValue = ref(false)
const counterValue = ref(5)
const sliderValue = ref(50)
const textareaModelValue = ref('')

// Multiple v-model
const formData = ref({
  firstName: '',
  lastName: '',
  email: ''
})

const settings = ref({
  theme: 'light',
  notifications: true,
  language: 'vi'
})

// Options
const checkboxOptions = [
  { value: 'vue', label: 'Vue.js' },
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular' }
]

const radioOptions = [
  { value: 'male', label: 'Nam' },
  { value: 'female', label: 'Nữ' },
  { value: 'other', label: 'Khác' }
]

const selectOptions = [
  { value: 'vue', label: 'Vue.js' },
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' }
]
</script>

<style scoped>
.v-model-view {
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
  text-align: center;
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
}

.section {
  margin-bottom: 3rem;
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
}

.section h2 {
  color: #42b983;
  margin-bottom: 1rem;
  border-bottom: 2px solid #42b983;
  padding-bottom: 0.5rem;
}

.explanation-box {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.explanation-box p {
  line-height: 1.6;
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
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.demo-section h3 {
  color: #42b983;
  margin-bottom: 1rem;
}

.interactive-demo {
  margin-bottom: 1.5rem;
}

.demo-controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.demo-controls label {
  font-weight: bold;
  color: #333;
}

.demo-input,
.demo-textarea,
.demo-select {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.demo-input:focus,
.demo-textarea:focus,
.demo-select:focus {
  outline: none;
  border-color: #42b983;
}

.demo-textarea {
  min-height: 100px;
  resize: vertical;
}

.demo-select {
  min-width: 200px;
}

.demo-range {
  width: 100%;
  margin: 1rem 0;
}

.result {
  padding: 0.75rem;
  background: #e8f5e9;
  border-left: 4px solid #42b983;
  border-radius: 4px;
  margin-top: 0.5rem;
}

.result strong {
  color: #42b983;
}

.result-box {
  margin-top: 1rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.result-box h4 {
  margin-top: 0;
  color: #42b983;
}

.result-box pre {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
}

.note {
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

.code-example {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 1.5rem;
  border-radius: 8px;
  overflow-x: auto;
  margin-top: 1rem;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
}

.comparison-table {
  overflow-x: auto;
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
  font-size: 0.9rem;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.tip-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.tip-card h4 {
  margin-top: 0;
  color: #42b983;
}

.tip-card ul {
  margin: 0;
  padding-left: 1.5rem;
}

.tip-card li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.comparison-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.old-way {
  background: #fee;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #e74c3c;
}

.new-way {
  background: #efe;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #2ecc71;
}

.old-way h4,
.new-way h4 {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.notes-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.note-item {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.note-item h4 {
  margin-top: 0;
  color: #42b983;
}

.note-item ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.note-item li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .comparison-box,
  .notes-list {
    grid-template-columns: 1fr;
  }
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

