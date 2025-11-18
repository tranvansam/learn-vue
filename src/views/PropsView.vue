<template>
  <div class="props-view">
    <h1>📦 Props trong Vue.js - Hướng dẫn chi tiết</h1>
    <p class="description">
      <strong>Props</strong> là cách truyền dữ liệu từ component cha xuống component con trong Vue. 
      Đây là một trong những khái niệm cơ bản và quan trọng nhất trong Vue.js.
    </p>

    <!-- Giới thiệu -->
    <div class="section">
      <h2>📖 Props là gì?</h2>
      <div class="explanation-box">
        <p>
          <strong>Props</strong> (Properties) là các thuộc tính chỉ đọc (read-only) được truyền từ component cha xuống component con. 
          Props giúp component có thể nhận dữ liệu từ bên ngoài và render dựa trên dữ liệu đó.
        </p>
        <div class="features-grid">
          <div class="feature-card">
            <h4>📥 One-way Data Flow</h4>
            <p>Dữ liệu chỉ chảy từ cha xuống con</p>
          </div>
          <div class="feature-card">
            <h4>🔒 Read-only</h4>
            <p>Component con không thể thay đổi props</p>
          </div>
          <div class="feature-card">
            <h4>✅ Type Safety</h4>
            <p>Hỗ trợ TypeScript và validation</p>
          </div>
          <div class="feature-card">
            <h4>🎯 Reusable</h4>
            <p>Component có thể tái sử dụng với dữ liệu khác</p>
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
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa interface cho props
interface Props {
  name: string
  age: number
  email?: string  // Optional prop
}

// Sử dụng defineProps với generic type
const props = defineProps&lt;Props&gt;()
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;{{ props.name }} - {{ props.age }} tuổi&lt;/p&gt;
    &lt;p v-if="props.email"&gt;Email: {{ props.email }}&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <PropsDemoBasic 
              :name="basicProps.name" 
              :age="basicProps.age"
              :email="basicProps.email"
            />

            <div class="control-panel">
              <label>
                Tên:
                <input v-model="basicProps.name" type="text" />
              </label>
              <label>
                Tuổi:
                <input v-model.number="basicProps.age" type="number" />
              </label>
              <label>
                Email (optional):
                <input v-model="basicProps.email" type="email" />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 2: Inline Type Definition</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa trực tiếp trong defineProps
const props = defineProps&lt;{
  title: string
  count: number
  isActive?: boolean
}&gt;()
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 3: Object Syntax (Runtime Validation)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Sử dụng object syntax với runtime validation
const props = defineProps({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 0
  },
  email: {
    type: String,
    required: false
  }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Default Values -->
    <div class="section">
      <h2>2️⃣ Default Values (Giá trị mặc định)</h2>
      
      <div class="explanation-box">
        <p>
          Bạn có thể cung cấp giá trị mặc định cho props bằng cách sử dụng <code>withDefaults</code> 
          hoặc <code>default</code> trong object syntax.
        </p>
      </div>

      <div class="demo-section">
        <h3>Cách 1: withDefaults (TypeScript)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Sử dụng withDefaults với TypeScript
const props = withDefaults(defineProps&lt;{
  title?: string
  count?: number
  isActive?: boolean
  tags?: string[]
}&gt;(), {
  title: 'Tiêu đề mặc định',
  count: 0,
  isActive: false,
  tags: () => []  // Array/Object phải dùng factory function
})
&lt;/script&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <PropsDemoWithDefaults 
              :title="defaultProps.title"
              :count="defaultProps.count"
              :is-active="defaultProps.isActive"
              :tags="defaultProps.tags"
            />
            <div class="control-panel">
              <label>
                Title (optional):
                <input v-model="defaultProps.title" type="text" />
              </label>
              <label>
                Count (optional):
                <input v-model.number="defaultProps.count" type="number" />
              </label>
              <label>
                <input v-model="defaultProps.isActive" type="checkbox" />
                Is Active (optional)
              </label>
            </div>
            <p class="note">💡 Thử xóa giá trị để xem default values hoạt động</p>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 2: default trong Object Syntax</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
const props = defineProps({
  name: {
    type: String,
    default: 'Anonymous'
  },
  age: {
    type: Number,
    default: 0
  },
  items: {
    type: Array,
    default: () => []  // Factory function cho Array/Object
  },
  config: {
    type: Object,
    default: () => ({})  // Factory function
  }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section important-notes">
        <h3>⚠️ Lưu ý quan trọng về Default Values:</h3>
        <div class="notes-list">
          <div class="note-item">
            <h4>1. Factory Function cho Array/Object</h4>
            <p>
              Khi default value là <code>Array</code> hoặc <code>Object</code>, bạn <strong>PHẢI</strong> dùng factory function 
              để tránh shared reference giữa các component instance.
            </p>
            <div class="code-example" v-pre>
              <pre><code>// ❌ SAI - Tất cả instance sẽ share cùng một array
default: []

// ✅ ĐÚNG - Mỗi instance có array riêng
default: () => []

// ❌ SAI
default: {}

// ✅ ĐÚNG
default: () => ({})</code></pre>
            </div>
          </div>
          <div class="note-item">
            <h4>2. Required vs Optional</h4>
            <p>
              Props không có <code>?</code> trong TypeScript hoặc <code>required: true</code> trong object syntax 
              là bắt buộc phải truyền từ component cha.
            </p>
            <div class="code-example" v-pre>
              <pre><code>// TypeScript: ? = optional
interface Props {
  name: string      // Required
  age?: number      // Optional
}

// Object syntax
defineProps({
  name: { type: String, required: true },  // Required
  age: { type: Number, default: 0 }          // Optional với default
})</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Validation -->
    <div class="section">
      <h2>3️⃣ Props Validation</h2>
      
      <div class="explanation-box">
        <p>
          Validation giúp đảm bảo props nhận đúng kiểu dữ liệu và giá trị hợp lệ. 
          Vue sẽ cảnh báo trong console nếu props không hợp lệ.
        </p>
      </div>

      <div class="demo-section">
        <h3>Ví dụ: Props với Validation</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <PropsDemoValidation 
              :score="validationProps.score"
              :status="validationProps.status"
              :level="validationProps.level"
            />
            <div class="control-panel">
              <label>
                Score (0-100):
                <input 
                  v-model.number="validationProps.score" 
                  type="number" 
                  min="0" 
                  max="100"
                />
              </label>
              <label>
                Status:
                <select v-model="validationProps.status">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </label>
              <label>
                Level (1-10):
                <input 
                  v-model.number="validationProps.level" 
                  type="number" 
                  min="1" 
                  max="10"
                />
              </label>
            </div>
            <p class="note">💡 Thử nhập giá trị ngoài phạm vi để xem validation hoạt động (xem Console)</p>
          </div>
        </div>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Object syntax với validation
const props = defineProps({
  score: {
    type: Number,
    required: true,
    validator: (value: number) => {
      // Validation function trả về true/false
      return value &gt;= 0 && value &lt;= 100
    }
  },
  status: {
    type: String as () => 'active' | 'inactive' | 'pending',
    default: 'pending',
    validator: (value: string) => {
      return ['active', 'inactive', 'pending'].includes(value)
    }
  },
  level: {
    type: Number,
    default: 1,
    validator: (value: number) => {
      return Number.isInteger(value) && value &gt; 0 && value &lt;= 10
    }
  }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Các kiểu dữ liệu được hỗ trợ:</h3>
        <div class="type-grid">
          <div class="type-card">
            <h4>Primitive Types</h4>
            <ul>
              <li><code>String</code></li>
              <li><code>Number</code></li>
              <li><code>Boolean</code></li>
              <li><code>Symbol</code></li>
            </ul>
          </div>
          <div class="type-card">
            <h4>Complex Types</h4>
            <ul>
              <li><code>Array</code></li>
              <li><code>Object</code></li>
              <li><code>Date</code></li>
              <li><code>Function</code></li>
            </ul>
          </div>
          <div class="type-card">
            <h4>Multiple Types</h4>
            <ul>
              <li><code>[String, Number]</code></li>
              <li><code>String | Number</code> (TS)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- TypeScript với Props -->
    <div class="section">
      <h2>4️⃣ TypeScript với Props</h2>
      
      <div class="explanation-box">
        <p>
          TypeScript cung cấp type safety cho props, giúp phát hiện lỗi tại compile-time 
          và cải thiện developer experience với autocomplete.
        </p>
      </div>

      <div class="demo-section">
        <h3>Cách 1: Interface (Khuyến nghị)</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Định nghĩa interface riêng
interface UserProps {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
  metadata?: Record&lt;string, any&gt;
}

const props = defineProps&lt;UserProps&gt;()

// Sử dụng props với type safety
console.log(props.name)  // ✅ TypeScript biết đây là string
console.log(props.role)  // ✅ TypeScript biết đây là 'admin' | 'user' | 'guest'
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 2: Type Alias</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Sử dụng type alias
type ProductProps = {
  id: number
  name: string
  price: number
  inStock: boolean
}

const props = defineProps&lt;ProductProps&gt;()
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 3: Generic Types</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Props với generic types
interface ListProps&lt;T&gt; {
  items: T[]
  renderItem?: (item: T) => string
}

// Sử dụng với type cụ thể
interface User {
  id: number
  name: string
}

const props = defineProps&lt;ListProps&lt;User&gt;&gt;()
&lt;/script&gt;</code></pre>
        </div>
      </div>

      <div class="demo-section">
        <h3>Cách 4: Complex Types</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
// Props với complex types
interface Props {
  user: {
    id: number
    name: string
    email: string
  }
  items: Array&lt;{
    name: string
    price: number
  }&gt;
  onLoad?: (data: any) => void  // Function prop
  config: Record&lt;string, any&gt;   // Object với string keys
}

const props = defineProps&lt;Props&gt;()

// TypeScript sẽ check type khi sử dụng
props.user.name  // ✅ string
props.items[0].price  // ✅ number
props.onLoad?.(props.user)  // ✅ Function call với optional chaining
&lt;/script&gt;</code></pre>
        </div>
        <div class="interactive-demo">
          <div class="demo-controls">
            <PropsDemoComplex 
              :user="complexProps.user"
              :items="complexProps.items"
              :on-load="handleLoad"
            />
            <div class="control-panel">
              <label>
                User Name:
                <input v-model="complexProps.user.name" type="text" />
              </label>
              <label>
                User Email:
                <input v-model="complexProps.user.email" type="email" />
              </label>
              <label>
                Role:
                <select v-model="complexProps.user.role">
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                  <option value="guest">Guest</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Object Syntax Options -->
    <div class="section">
      <h2>5️⃣ Object Syntax - Các Options chi tiết</h2>
      
      <div class="explanation-box">
        <p>
          Object syntax cho phép bạn định nghĩa props với nhiều options như <code>type</code>, 
          <code>required</code>, <code>default</code>, và <code>validator</code>.
        </p>
      </div>

      <div class="demo-section">
        <h3>Các Options trong Object Syntax:</h3>
        <div class="options-grid">
          <div class="option-card">
            <h4>type</h4>
            <p>Kiểu dữ liệu của prop</p>
            <div class="code-example" v-pre>
              <pre><code>type: String
type: Number
type: Boolean
type: Array
type: Object
type: Date
type: Function
type: [String, Number]  // Multiple types</code></pre>
            </div>
          </div>
          <div class="option-card">
            <h4>required</h4>
            <p>Prop có bắt buộc hay không</p>
            <div class="code-example" v-pre>
              <pre><code>required: true   // Bắt buộc
required: false  // Optional (mặc định)</code></pre>
            </div>
          </div>
          <div class="option-card">
            <h4>default</h4>
            <p>Giá trị mặc định</p>
            <div class="code-example" v-pre>
              <pre><code>default: 'Hello'
default: 0
default: () => []  // Factory function
default: () => ({})</code></pre>
            </div>
          </div>
          <div class="option-card">
            <h4>validator</h4>
            <p>Function kiểm tra giá trị hợp lệ</p>
            <div class="code-example" v-pre>
              <pre><code>validator: (value) => {
  return value &gt;= 0 && value &lt;= 100
}</code></pre>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ đầy đủ với tất cả options:</h3>
        <div class="code-example" v-pre>
          <pre><code>&lt;script setup lang="ts"&gt;
const props = defineProps({
  // Required string
  name: {
    type: String,
    required: true
  },
  
  // Optional number với default
  age: {
    type: Number,
    default: 0
  },
  
  // Optional boolean với default
  isActive: {
    type: Boolean,
    default: false
  },
  
  // Array với factory function
  tags: {
    type: Array as () => string[],
    default: () => []
  },
  
  // Object với factory function
  config: {
    type: Object as () => Record&lt;string, any&gt;,
    default: () => ({})
  },
  
  // Number với validation
  score: {
    type: Number,
    required: true,
    validator: (value: number) => {
      return value &gt;= 0 && value &lt;= 100
    }
  },
  
  // Multiple types
  id: {
    type: [String, Number],
    required: true
  },
  
  // Function prop
  onSubmit: {
    type: Function as () => (data: any) => void,
    required: false
  }
})
&lt;/script&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Các lưu ý quan trọng -->
    <div class="section important-notes">
      <h2>⚠️ Các lưu ý quan trọng</h2>
      
      <div class="notes-list">
        <div class="note-item">
          <h4>1. Props là Read-only</h4>
          <p>
            Component con không thể thay đổi props trực tiếp. Nếu cần thay đổi, 
            hãy tạo local state hoặc emit event lên component cha.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ SAI - Không thể mutate props
const props = defineProps&lt;{ count: number }&gt;()
props.count++  // Lỗi!

// ✅ ĐÚNG - Tạo local state
const props = defineProps&lt;{ count: number }&gt;()
const localCount = ref(props.count)
localCount.value++

// ✅ ĐÚNG - Emit event lên cha
const props = defineProps&lt;{ count: number }&gt;()
const emit = defineEmits&lt;{ 'update:count': [value: number] }&gt;()
emit('update:count', props.count + 1)</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>2. Props không reactive trong setup()</h4>
          <p>
            Props là reactive trong template, nhưng nếu bạn destructure props trong setup(), 
            bạn sẽ mất reactivity. Sử dụng <code>toRefs</code> hoặc truy cập qua <code>props.xxx</code>.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ SAI - Mất reactivity
const props = defineProps&lt;{ name: string }&gt;()
const { name } = props  // name không reactive

// ✅ ĐÚNG - Giữ nguyên reactivity
const props = defineProps&lt;{ name: string }&gt;()
// Sử dụng props.name trong template

// ✅ ĐÚNG - Dùng toRefs
import { toRefs } from 'vue'
const props = defineProps&lt;{ name: string }&gt;()
const { name } = toRefs(props)  // name là Ref, vẫn reactive</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>3. Factory Function cho Array/Object</h4>
          <p>
            Luôn dùng factory function cho default value của Array và Object để tránh shared reference.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// ❌ SAI - Tất cả instance share cùng array
default: []

// ✅ ĐÚNG - Mỗi instance có array riêng
default: () => []

// ❌ SAI
default: {}

// ✅ ĐÚNG
default: () => ({})</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>4. TypeScript với Object Syntax</h4>
          <p>
            Khi dùng object syntax với TypeScript, cần type assertion để TypeScript hiểu đúng type.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Type assertion cho Array
tags: {
  type: Array as () => string[],
  default: () => []
}

// Type assertion cho Object
config: {
  type: Object as () => { key: string },
  default: () => ({})
}

// Type assertion cho Function
onSubmit: {
  type: Function as () => (data: any) => void
}</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>5. Props naming convention</h4>
          <p>
            Props nên dùng camelCase trong JavaScript/TypeScript, nhưng kebab-case trong template.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Script
const props = defineProps&lt;{
  userName: string
  isActive: boolean
}&gt;()

// Template
&lt;Component 
  :user-name="name"
  :is-active="active"
/&gt;</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>6. Boolean Props</h4>
          <p>
            Boolean props có thể được truyền mà không cần giá trị. 
            Chỉ cần có attribute là <code>true</code>, không có là <code>false</code>.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Cả hai đều đúng
&lt;Component :is-active="true" /&gt;
&lt;Component is-active /&gt;  // Tương đương true

// false
&lt;Component :is-active="false" /&gt;
// hoặc không truyền prop</code></pre>
          </div>
        </div>

        <div class="note-item">
          <h4>7. Props vs Data</h4>
          <p>
            Props là dữ liệu từ bên ngoài (component cha), Data là dữ liệu nội bộ của component.
            Không nên dùng props như data local.
          </p>
          <div class="code-example" v-pre>
            <pre><code>// Props - từ component cha
const props = defineProps&lt;{ count: number }&gt;()

// Data - nội bộ component
const localCount = ref(0)

// Không nên mutate props, dùng data thay thế
const increment = () => {
  localCount.value++  // ✅ Đúng
  // props.count++     // ❌ Sai
}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- So sánh TypeScript vs Object Syntax -->
    <div class="section">
      <h2>6️⃣ So sánh: TypeScript vs Object Syntax</h2>
      
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>TypeScript Syntax</th>
              <th>Object Syntax</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cú pháp</strong></td>
              <td><code>defineProps&lt;Props&gt;()</code></td>
              <td><code>defineProps({ ... })</code></td>
            </tr>
            <tr>
              <td><strong>Type Safety</strong></td>
              <td>Compile-time (tốt hơn)</td>
              <td>Runtime (chỉ cảnh báo)</td>
            </tr>
            <tr>
              <td><strong>Default Values</strong></td>
              <td>Cần <code>withDefaults</code></td>
              <td>Dùng <code>default</code> option</td>
            </tr>
            <tr>
              <td><strong>Validation</strong></td>
              <td>Không có (dùng TypeScript types)</td>
              <td>Có <code>validator</code> function</td>
            </tr>
            <tr>
              <td><strong>Performance</strong></td>
              <td>Tốt hơn (compile-time)</td>
              <td>Kém hơn (runtime check)</td>
            </tr>
            <tr>
              <td><strong>Khi nào dùng</strong></td>
              <td>Dự án TypeScript, cần type safety</td>
              <td>Cần runtime validation, không dùng TS</td>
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
            <li>Đặt tên props rõ ràng, mô tả đúng mục đích</li>
            <li>Dùng factory function cho Array/Object default</li>
            <li>Validate props với validator khi cần</li>
            <li>Document props với JSDoc comments</li>
            <li>Dùng optional props (?) cho props không bắt buộc</li>
            <li>Giữ props đơn giản, tránh props quá phức tạp</li>
          </ul>
        </div>
        <div class="practice-item">
          <h4>❌ Không nên:</h4>
          <ul>
            <li>Mutate props trực tiếp trong component con</li>
            <li>Destructure props mà không dùng toRefs</li>
            <li>Dùng default: [] hoặc default: {} (phải dùng factory)</li>
            <li>Truyền quá nhiều props (nên dùng object prop)</li>
            <li>Đặt tên props không rõ ràng</li>
            <li>Quên validate props quan trọng</li>
            <li>Dùng props như local state</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Ví dụ thực tế -->
    <div class="section">
      <h2>7️⃣ Ví dụ thực tế</h2>
      
      <div class="demo-section">
        <h3>Ví dụ 1: Props đơn giản</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <UserCard :name="userName" :age="userAge" />
            <div class="control-panel">
              <label>
                Nhập tên:
                <input v-model="userName" type="text" placeholder="Nhập tên của bạn" />
              </label>
              <label>
                Nhập tuổi:
                <input v-model.number="userAge" type="number" placeholder="Nhập tuổi" />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 2: Props với validation</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ColorBox :color="selectedColor" />
            <div class="control-panel">
              <label>
                Chọn màu:
                <select v-model="selectedColor">
                  <option value="blue">Xanh dương</option>
                  <option value="green">Xanh lá</option>
                  <option value="red">Đỏ</option>
                  <option value="purple">Tím</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="demo-section">
        <h3>Ví dụ 3: Props với object</h3>
        <div class="interactive-demo">
          <div class="demo-controls">
            <ProductCard :product="product" />
          </div>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section summary">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>TypeScript Syntax</h3>
          <p>Type safety tại compile-time</p>
          <code>defineProps&lt;Props&gt;()</code>
        </div>
        <div class="summary-card">
          <h3>Object Syntax</h3>
          <p>Runtime validation</p>
          <code>defineProps({ type, required, default, validator })</code>
        </div>
        <div class="summary-card">
          <h3>Default Values</h3>
          <p>withDefaults hoặc default option</p>
          <code>default: () => []</code>
        </div>
        <div class="summary-card">
          <h3>Read-only</h3>
          <p>Không thể mutate props</p>
          <code>props.name = 'new' // ❌</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UserCard from '../components/UserCard.vue'
import ColorBox from '../components/ColorBox.vue'
import ProductCard from '../components/ProductCard.vue'
import PropsDemoBasic from '../components/PropsDemoBasic.vue'
import PropsDemoWithDefaults from '../components/PropsDemoWithDefaults.vue'
import PropsDemoValidation from '../components/PropsDemoValidation.vue'
import PropsDemoComplex from '../components/PropsDemoComplex.vue'

// Basic props
const userName = ref('Nguyễn Văn A')
const userAge = ref(25)
const selectedColor = ref<'blue' | 'green' | 'red' | 'purple'>('blue')

const product = ref({
  name: 'Laptop Dell XPS 15',
  price: 25000000,
  description: 'Laptop cao cấp với màn hình 4K',
  inStock: true
})

// Demo props
const basicProps = ref({
  name: 'Nguyễn Văn A',
  age: 25,
  email: 'nguyenvana@example.com'
})

const defaultProps = ref({
  title: '',
  count: 0,
  isActive: false,
  tags: ['vue', 'typescript']
})

const validationProps = ref({
  score: 85,
  status: 'active' as 'active' | 'inactive' | 'pending',
  level: 5
})

const complexProps = ref({
  user: {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    role: 'admin' as 'admin' | 'user' | 'guest',
    metadata: {
      department: 'IT',
      joinDate: '2024-01-01'
    }
  },
  items: [
    { name: 'Item 1', price: 100000 },
    { name: 'Item 2', price: 200000 }
  ]
})

const handleLoad = (data: any) => {
  console.log('Callback được gọi với data:', data)
}
</script>

<style scoped>
.props-view {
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

.control-panel {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 4px;
}

.control-panel label {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 150px;
}

.control-panel input,
.control-panel select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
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

.type-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.type-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.type-card h4 {
  margin-top: 0;
  color: #42b983;
}

.type-card ul {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
}

.type-card li {
  margin: 0.5rem 0;
}

.type-card code {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.85rem;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.option-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.option-card h4 {
  margin-top: 0;
  color: #42b983;
}

.option-card p {
  margin-bottom: 0.5rem;
  color: #666;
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
  .type-grid,
  .options-grid {
    grid-template-columns: 1fr;
  }
  
  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
