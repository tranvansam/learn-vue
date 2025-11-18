<template>
  <div class="syntax-overview-view">
    <h1>📚 Tổng quan Cú pháp Vue.js</h1>
    <p class="description">
      Trang tham khảo nhanh về tất cả cú pháp và khái niệm trong Vue.js
    </p>

    <!-- Template Syntax -->
    <div class="section">
      <h2>📝 Template Syntax</h2>
      
      <div class="syntax-category">
        <h3>1. Interpolation (Text Binding)</h3>
        <div class="syntax-grid">
          <div class="syntax-card" v-pre>
            <h4>Text Interpolation</h4>
            <pre><code>&lt;span&gt;{{ message }}&lt;/span&gt;</code></pre>
            <p>Hiển thị giá trị của <code>message</code></p>
          </div>
          <div class="syntax-card">
            <h4>Raw HTML</h4>
            <pre><code>&lt;div v-html="rawHtml"&gt;&lt;/div&gt;</code></pre>
            <p>Render HTML (cẩn thận với XSS!)</p>
          </div>
          <div class="syntax-card" v-pre>
            <h4>Text Directive</h4>
            <pre><code>&lt;span v-text="message"&gt;&lt;/span&gt;</code></pre>
            <p>Tương đương <code>{{ message }}</code></p>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>2. Attributes Binding</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>v-bind (Full)</h4>
            <pre><code>&lt;img v-bind:src="imageUrl" /&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-bind (Shorthand)</h4>
            <pre><code>&lt;img :src="imageUrl" /&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Dynamic Attribute</h4>
            <pre><code>&lt;button :[attr]="value"&gt;&lt;/button&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Class Binding</h4>
            <pre><code>&lt;div :class="{ active: isActive }"&gt;&lt;/div&gt;
&lt;div :class="[classA, classB]"&gt;&lt;/div&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Style Binding</h4>
            <pre><code>&lt;div :style="{ color: textColor }"&gt;&lt;/div&gt;
&lt;div :style="styleObject"&gt;&lt;/div&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>3. Event Handling</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>v-on (Full)</h4>
            <pre><code>&lt;button v-on:click="handleClick"&gt;&lt;/button&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-on (Shorthand)</h4>
            <pre><code>&lt;button @click="handleClick"&gt;&lt;/button&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Inline Handler</h4>
            <pre><code>&lt;button @click="count++"&gt;&lt;/button&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Method Handler</h4>
            <pre><code>&lt;button @click="handleClick"&gt;&lt;/button&gt;
&lt;button @click="handleClick($event)"&gt;&lt;/button&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Event Modifiers</h4>
            <pre><code>&lt;form @submit.prevent="onSubmit"&gt;
&lt;button @click.stop="doThis"&gt;
&lt;input @keyup.enter="submit"&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>4. Two-way Binding</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>v-model</h4>
            <pre><code>&lt;input v-model="message" /&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-model với Modifiers</h4>
            <pre><code>&lt;input v-model.number="age" /&gt;
&lt;input v-model.trim="text" /&gt;
&lt;input v-model.lazy="value" /&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-model với Components</h4>
            <pre><code>&lt;CustomInput v-model="value" /&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Directives -->
    <div class="section">
      <h2>🎯 Directives</h2>
      
      <div class="syntax-category">
        <h3>Conditional Rendering</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>v-if</h4>
            <pre><code>&lt;div v-if="condition"&gt;Hiển thị&lt;/div&gt;</code></pre>
            <p>Render khi condition = true</p>
          </div>
          <div class="syntax-card">
            <h4>v-else-if</h4>
            <pre><code>&lt;div v-else-if="otherCondition"&gt;&lt;/div&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-else</h4>
            <pre><code>&lt;div v-else&gt;Mặc định&lt;/div&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>v-show</h4>
            <pre><code>&lt;div v-show="condition"&gt;Ẩn/Hiện&lt;/div&gt;</code></pre>
            <p>Dùng CSS display</p>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>List Rendering</h3>
        <div class="syntax-grid">
          <div class="syntax-card" v-pre>
            <h4>v-for (Array)</h4>
            <pre><code>&lt;li v-for="item in items" :key="item.id"&gt;
  {{ item.name }}
&lt;/li&gt;</code></pre>
          </div>
          <div class="syntax-card" v-pre>
            <h4>v-for (với index)</h4>
            <pre><code>&lt;li v-for="(item, index) in items"&gt;
  {{ index }}: {{ item }}
&lt;/li&gt;</code></pre>
          </div>
          <div class="syntax-card" v-pre>
            <h4>v-for (Object)</h4>
            <pre><code>&lt;li v-for="(value, key) in object"&gt;
  {{ key }}: {{ value }}
&lt;/li&gt;</code></pre>
          </div>
          <div class="syntax-card" v-pre>
            <h4>v-for (Number)</h4>
            <pre><code>&lt;span v-for="n in 10"&gt;{{ n }}&lt;/span&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>Other Directives</h3>
        <div class="syntax-grid">
          <div class="syntax-card" v-pre>
            <h4>v-once</h4>
            <pre><code>&lt;span v-once&gt;{{ message }}&lt;/span&gt;</code></pre>
            <p>Render một lần duy nhất</p>
          </div>
          <div class="syntax-card" v-pre>
            <h4>v-pre</h4>
            <pre><code>&lt;div v-pre&gt;{{ raw }}&lt;/div&gt;</code></pre>
            <p>Bỏ qua compilation</p>
          </div>
          <div class="syntax-card" v-pre>
            <h4>v-cloak</h4>
            <pre><code>&lt;div v-cloak&gt;{{ message }}&lt;/div&gt;</code></pre>
            <p>Ẩn khi chưa compile</p>
          </div>
          <div class="syntax-card">
            <h4>v-memo</h4>
            <pre><code>&lt;div v-memo="[valueA, valueB]"&gt;
  ...expensive content...
&lt;/div&gt;</code></pre>
            <p>Cache render (Vue 3)</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Component Syntax -->
    <div class="section">
      <h2>🧩 Component Syntax</h2>
      
      <div class="syntax-category">
        <h3>1. Component Registration</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Global Registration</h4>
            <pre><code>app.component('MyComponent', {
  // component options
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Local Registration</h4>
            <pre><code>import MyComponent from './MyComponent.vue'

export default {
  components: {
    MyComponent
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Auto Import (script setup)</h4>
            <pre><code>&lt;script setup&gt;
import MyComponent from './MyComponent.vue'
// Tự động available trong template
&lt;/script&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>2. Props</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Define Props (Options)</h4>
            <pre><code>export default {
  props: ['title', 'count'],
  props: {
    title: String,
    count: Number
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Define Props (Composition)</h4>
            <pre><code>const props = defineProps({
  title: String,
  count: Number
})

// Hoặc với TypeScript
defineProps&lt;{
  title: string
  count: number
}&gt;()</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Pass Props</h4>
            <pre><code>&lt;MyComponent title="Hello" :count="5" /&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>3. Events (Emit)</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Define Emits (Options)</h4>
            <pre><code>export default {
  emits: ['update', 'delete']
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Define Emits (Composition)</h4>
            <pre><code>const emit = defineEmits(['update', 'delete'])

// Hoặc với TypeScript
const emit = defineEmits&lt;{
  update: [id: number]
  delete: [id: number]
}&gt;()</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Emit Event</h4>
            <pre><code>emit('update', 123)
emit('delete', 456)</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Listen Event</h4>
            <pre><code>&lt;MyComponent @update="handleUpdate" /&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>4. Slots</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Default Slot</h4>
            <pre><code>&lt;!-- Component --&gt;
&lt;slot&gt;&lt;/slot&gt;

&lt;!-- Usage --&gt;
&lt;MyComponent&gt;Content&lt;/MyComponent&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Named Slots</h4>
            <pre><code>&lt;!-- Component --&gt;
&lt;slot name="header"&gt;&lt;/slot&gt;
&lt;slot name="footer"&gt;&lt;/slot&gt;

&lt;!-- Usage --&gt;
&lt;template #header&gt;Header&lt;/template&gt;
&lt;template #footer&gt;Footer&lt;/template&gt;</code></pre>
          </div>
          <div class="syntax-card" v-pre>
            <h4>Scoped Slots</h4>
            <pre><code>&lt;!-- Component --&gt;
&lt;slot :item="item"&gt;&lt;/slot&gt;

&lt;!-- Usage --&gt;
&lt;template #default="{ item }"&gt;
  {{ item.name }}
&lt;/template&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Composition API -->
    <div class="section">
      <h2>⚙️ Composition API</h2>
      
      <div class="syntax-category">
        <h3>1. Setup Function</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Basic Setup</h4>
            <pre><code>&lt;script setup&gt;
import { ref } from 'vue'

const count = ref(0)
&lt;/script&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Setup Function (Alternative)</h4>
            <pre><code>export default {
  setup() {
    const count = ref(0)
    return { count }
  }
}</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>2. Reactivity</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>ref</h4>
            <pre><code>import { ref } from 'vue'

const count = ref(0)
const name = ref('Vue')

// Truy cập
count.value++
console.log(name.value)</code></pre>
          </div>
          <div class="syntax-card">
            <h4>reactive</h4>
            <pre><code>import { reactive } from 'vue'

const state = reactive({
  count: 0,
  name: 'Vue'
})

// Truy cập trực tiếp
state.count++
console.log(state.name)</code></pre>
          </div>
          <div class="syntax-card">
            <h4>computed</h4>
            <pre><code>import { computed } from 'vue'

const doubleCount = computed(() => count.value * 2)

// Read-only
console.log(doubleCount.value)</code></pre>
          </div>
          <div class="syntax-card">
            <h4>watch</h4>
            <pre><code>import { watch } from 'vue'

watch(count, (newVal, oldVal) => {
  console.log(newVal, oldVal)
})

// Watch multiple
watch([count, name], ([newCount, newName]) => {
  // ...
})</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>3. Lifecycle Hooks</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>onBeforeMount</h4>
            <pre><code>import { onBeforeMount } from 'vue'

onBeforeMount(() => {
  // Trước khi mount
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>onMounted</h4>
            <pre><code>import { onMounted } from 'vue'

onMounted(() => {
  // Sau khi mount
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>onBeforeUpdate</h4>
            <pre><code>import { onBeforeUpdate } from 'vue'

onBeforeUpdate(() => {
  // Trước khi update
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>onUpdated</h4>
            <pre><code>import { onUpdated } from 'vue'

onUpdated(() => {
  // Sau khi update
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>onBeforeUnmount</h4>
            <pre><code>import { onBeforeUnmount } from 'vue'

onBeforeUnmount(() => {
  // Trước khi unmount
})</code></pre>
          </div>
          <div class="syntax-card">
            <h4>onUnmounted</h4>
            <pre><code>import { onUnmounted } from 'vue'

onUnmounted(() => {
  // Sau khi unmount
})</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Options API -->
    <div class="section">
      <h2>📋 Options API</h2>
      
      <div class="syntax-category">
        <h3>Component Options</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>data</h4>
            <pre><code>export default {
  data() {
    return {
      count: 0,
      name: 'Vue'
    }
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>computed</h4>
            <pre><code>export default {
  computed: {
    doubleCount() {
      return this.count * 2
    }
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>methods</h4>
            <pre><code>export default {
  methods: {
    increment() {
      this.count++
    }
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>watch</h4>
            <pre><code>export default {
  watch: {
    count(newVal, oldVal) {
      console.log(newVal, oldVal)
    }
  }
}</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Lifecycle Hooks</h4>
            <pre><code>export default {
  beforeCreate() {},
  created() {},
  beforeMount() {},
  mounted() {},
  beforeUpdate() {},
  updated() {},
  beforeUnmount() {},
  unmounted() {}
}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Advanced Features -->
    <div class="section">
      <h2>🚀 Advanced Features</h2>
      
      <div class="syntax-category">
        <h3>1. Provide / Inject</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Provide</h4>
            <pre><code>import { provide } from 'vue'

provide('theme', 'dark')
provide('user', { name: 'John' })</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Inject</h4>
            <pre><code>import { inject } from 'vue'

const theme = inject('theme')
const user = inject('user', 'default') // với default</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>2. Template Refs</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Ref Element</h4>
            <pre><code>&lt;template&gt;
  &lt;input ref="inputRef" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref, onMounted } from 'vue'

const inputRef = ref(null)

onMounted(() => {
  inputRef.value.focus()
})
&lt;/script&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Ref Component</h4>
            <pre><code>&lt;ChildComponent ref="childRef" /&gt;

const childRef = ref(null)
childRef.value.someMethod()</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>3. Teleport</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Basic Teleport</h4>
            <pre><code>&lt;teleport to="body"&gt;
  &lt;div class="modal"&gt;Modal&lt;/div&gt;
&lt;/teleport&gt;</code></pre>
          </div>
          <div class="syntax-card">
            <h4>Conditional Teleport</h4>
            <pre><code>&lt;teleport to="#modals" v-if="show"&gt;
  &lt;Modal /&gt;
&lt;/teleport&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>4. Suspense</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>Basic Suspense</h4>
            <pre><code>&lt;Suspense&gt;
  &lt;template #default&gt;
    &lt;AsyncComponent /&gt;
  &lt;/template&gt;
  &lt;template #fallback&gt;
    &lt;div&gt;Loading...&lt;/div&gt;
  &lt;/template&gt;
&lt;/Suspense&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Built-in Components -->
    <div class="section">
      <h2>🧰 Built-in Components</h2>
      
      <div class="syntax-category">
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>component</h4>
            <pre><code>&lt;component :is="currentComponent" /&gt;</code></pre>
            <p>Dynamic component</p>
          </div>
          <div class="syntax-card">
            <h4>Transition</h4>
            <pre><code>&lt;Transition name="fade"&gt;
  &lt;div v-if="show"&gt;Content&lt;/div&gt;
&lt;/Transition&gt;</code></pre>
            <p>Transition effects</p>
          </div>
          <div class="syntax-card" v-pre>
            <h4>TransitionGroup</h4>
            <pre><code>&lt;TransitionGroup name="list"&gt;
  &lt;div v-for="item in items" :key="item.id"&gt;
    {{ item }}
  &lt;/div&gt;
&lt;/TransitionGroup&gt;</code></pre>
            <p>List transitions</p>
          </div>
          <div class="syntax-card">
            <h4>KeepAlive</h4>
            <pre><code>&lt;KeepAlive&gt;
  &lt;component :is="currentView" /&gt;
&lt;/KeepAlive&gt;</code></pre>
            <p>Cache components</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Special Attributes -->
    <div class="section">
      <h2>🔑 Special Attributes</h2>
      
      <div class="syntax-category">
        <div class="syntax-grid">
          <div class="syntax-card" v-pre>
            <h4>key</h4>
            <pre><code>&lt;div v-for="item in items" :key="item.id"&gt;
  {{ item.name }}
&lt;/div&gt;</code></pre>
            <p>Unique identifier cho v-for</p>
          </div>
          <div class="syntax-card">
            <h4>ref</h4>
            <pre><code>&lt;input ref="inputRef" /&gt;</code></pre>
            <p>Template reference</p>
          </div>
          <div class="syntax-card">
            <h4>is</h4>
            <pre><code>&lt;component :is="componentName" /&gt;</code></pre>
            <p>Dynamic component</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modifiers -->
    <div class="section">
      <h2>⚡ Modifiers</h2>
      
      <div class="syntax-category">
        <h3>Event Modifiers</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>.stop</h4>
            <pre><code>&lt;button @click.stop="doThis"&gt;&lt;/button&gt;</code></pre>
            <p>event.stopPropagation()</p>
          </div>
          <div class="syntax-card">
            <h4>.prevent</h4>
            <pre><code>&lt;form @submit.prevent="onSubmit"&gt;&lt;/form&gt;</code></pre>
            <p>event.preventDefault()</p>
          </div>
          <div class="syntax-card">
            <h4>.once</h4>
            <pre><code>&lt;button @click.once="doThis"&gt;&lt;/button&gt;</code></pre>
            <p>Chỉ trigger một lần</p>
          </div>
          <div class="syntax-card">
            <h4>.capture</h4>
            <pre><code>&lt;div @click.capture="doThis"&gt;&lt;/div&gt;</code></pre>
            <p>Capture mode</p>
          </div>
          <div class="syntax-card">
            <h4>.self</h4>
            <pre><code>&lt;div @click.self="doThis"&gt;&lt;/div&gt;</code></pre>
            <p>Chỉ khi click chính element</p>
          </div>
          <div class="syntax-card">
            <h4>Key Modifiers</h4>
            <pre><code>&lt;input @keyup.enter="submit"&gt;
&lt;input @keyup.esc="cancel"&gt;
&lt;input @keyup.ctrl.enter="submit"&gt;</code></pre>
          </div>
        </div>
      </div>

      <div class="syntax-category">
        <h3>v-model Modifiers</h3>
        <div class="syntax-grid">
          <div class="syntax-card">
            <h4>.lazy</h4>
            <pre><code>&lt;input v-model.lazy="msg"&gt;</code></pre>
            <p>Sync sau @change thay vì @input</p>
          </div>
          <div class="syntax-card">
            <h4>.number</h4>
            <pre><code>&lt;input v-model.number="age"&gt;</code></pre>
            <p>Convert sang number</p>
          </div>
          <div class="syntax-card">
            <h4>.trim</h4>
            <pre><code>&lt;input v-model.trim="text"&gt;</code></pre>
            <p>Trim whitespace</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Reference Table -->
    <div class="section">
      <h2>📊 Bảng Tham Khảo Nhanh</h2>
      
      <div class="quick-reference" v-pre>
        <table class="reference-table">
          <thead>
            <tr>
              <th>Mục đích</th>
              <th>Cú pháp</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hiển thị text</strong></td>
              <td><code>{{ }}</code></td>
              <td><code>{{ message }}</code></td>
            </tr>
            <tr>
              <td><strong>Bind attribute</strong></td>
              <td><code>:attr</code> hoặc <code>v-bind:attr</code></td>
              <td><code>:src="url"</code></td>
            </tr>
            <tr>
              <td><strong>Event handler</strong></td>
              <td><code>@event</code> hoặc <code>v-on:event</code></td>
              <td><code>@click="handler"</code></td>
            </tr>
            <tr>
              <td><strong>Two-way binding</strong></td>
              <td><code>v-model</code></td>
              <td><code>v-model="value"</code></td>
            </tr>
            <tr>
              <td><strong>Conditional</strong></td>
              <td><code>v-if</code>, <code>v-show</code></td>
              <td><code>v-if="condition"</code></td>
            </tr>
            <tr>
              <td><strong>Loop</strong></td>
              <td><code>v-for</code></td>
              <td><code>v-for="item in items"</code></td>
            </tr>
            <tr>
              <td><strong>Props</strong></td>
              <td><code>:prop</code> hoặc <code>prop="value"</code></td>
              <td><code>:title="title"</code></td>
            </tr>
            <tr>
              <td><strong>Emit</strong></td>
              <td><code>@event</code></td>
              <td><code>@update="handler"</code></td>
            </tr>
            <tr>
              <td><strong>Slot</strong></td>
              <td><code>&lt;slot&gt;</code>, <code>#name</code></td>
              <td><code>&lt;template #header&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Ref</strong></td>
              <td><code>ref="name"</code></td>
              <td><code>ref="inputRef"</code></td>
            </tr>
            <tr>
              <td><strong>Key</strong></td>
              <td><code>:key</code></td>
              <td><code>:key="item.id"</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tips & Tricks -->
    <div class="section">
      <h2>💡 Tips & Tricks</h2>
      
      <div class="tips-grid">
        <div class="tip-card">
          <h4>Shorthand Syntax</h4>
          <ul>
            <li><code>v-bind:</code> → <code>:</code></li>
            <li><code>v-on:</code> → <code>@</code></li>
            <li><code>v-slot:</code> → <code>#</code></li>
          </ul>
        </div>
        <div class="tip-card">
          <h4>Dynamic Arguments</h4>
          <ul>
            <li><code>:[attr]="value"</code></li>
            <li><code>@[event]="handler"</code></li>
            <li><code>v-memo:[key]="value"</code></li>
          </ul>
        </div>
        <div class="tip-card">
          <h4>Multiple Modifiers</h4>
          <ul>
            <li><code>@click.stop.prevent</code></li>
            <li><code>v-model.trim.lazy</code></li>
            <li><code>@keyup.ctrl.enter</code></li>
          </ul>
        </div>
        <div class="tip-card" v-pre>
          <h4>Computed trong Template</h4>
          <ul>
            <li><code>{{ computedValue }}</code></li>
            <li><code>{{ methodCall() }}</code> - Không khuyến nghị</li>
            <li>Dùng computed thay vì method trong template</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Common Patterns -->
    <div class="section">
      <h2>🎨 Common Patterns</h2>
      
      <div class="patterns-grid">
        <div class="pattern-card">
          <h4>Conditional Class</h4>
          <pre><code>&lt;div :class="{ active: isActive, disabled: isDisabled }"&gt;
&lt;div :class="[classA, classB]"&gt;
&lt;div :class="[isActive ? 'active' : '']"&gt;</code></pre>
        </div>
        <div class="pattern-card">
          <h4>Conditional Style</h4>
          <pre><code>&lt;div :style="{ color: textColor, fontSize: size + 'px' }"&gt;
&lt;div :style="styleObject"&gt;</code></pre>
        </div>
        <div class="pattern-card" v-pre>
          <h4>List với Key</h4>
          <pre><code>&lt;div v-for="item in items" :key="item.id"&gt;
  {{ item.name }}
&lt;/div&gt;</code></pre>
        </div>
        <div class="pattern-card">
          <h4>Event với Parameters</h4>
          <pre><code>&lt;button @click="handleClick(id, $event)"&gt;
&lt;button @click="() => handleClick(id)"&gt;</code></pre>
        </div>
      </div>
    </div>

    <!-- Tóm tắt -->
    <div class="section">
      <h2>📝 Tóm tắt</h2>
      <div class="summary-box">
        <div class="summary-item">
          <h3>Template Syntax</h3>
          <p>Interpolation, binding, events, directives</p>
        </div>
        <div class="summary-item">
          <h3>Components</h3>
          <p>Props, emits, slots, refs</p>
        </div>
        <div class="summary-item">
          <h3>Composition API</h3>
          <p>ref, reactive, computed, watch, lifecycle</p>
        </div>
        <div class="summary-item">
          <h3>Options API</h3>
          <p>data, computed, methods, watch, lifecycle</p>
        </div>
        <div class="summary-item">
          <h3>Advanced</h3>
          <p>Provide/inject, teleport, suspense, transitions</p>
        </div>
      </div>
      <p class="final-note">
        <strong>Lưu ý:</strong> Trang này là tham khảo nhanh. Để hiểu sâu hơn, hãy xem các trang chi tiết khác!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Trang tổng quan cú pháp Vue
</script>

<style scoped>
.syntax-overview-view {
  max-width: 1400px;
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
  margin-bottom: 4rem;
}

h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  border-bottom: 3px solid #42b983;
  padding-bottom: 0.5rem;
  font-size: 1.8rem;
}

.syntax-category {
  margin-bottom: 2.5rem;
}

.syntax-category h3 {
  color: #42b983;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.syntax-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.syntax-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b983;
  transition: transform 0.3s, box-shadow 0.3s;
}

.syntax-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.syntax-card h4 {
  margin-top: 0;
  color: #42b983;
  font-size: 1.1rem;
}

.syntax-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.75rem 0;
  font-size: 0.9rem;
  line-height: 1.6;
}

.syntax-card code {
  font-family: 'Courier New', monospace;
}

.syntax-card p {
  margin: 0.5rem 0 0 0;
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
}

.syntax-card code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e83e8c;
  font-size: 0.85rem;
}

.quick-reference {
  margin-top: 1.5rem;
}

.reference-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.reference-table th,
.reference-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.reference-table th {
  background: #42b983;
  color: white;
  font-weight: bold;
}

.reference-table tr:hover {
  background: #f5f5f5;
}

.reference-table code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.tip-card {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #4CAF50;
}

.tip-card h4 {
  margin-top: 0;
  color: #2c3e50;
}

.tip-card ul {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
}

.tip-card li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.tip-card li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: #4CAF50;
  font-weight: bold;
}

.patterns-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.pattern-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 3px solid #42b983;
}

.pattern-card h4 {
  margin-top: 0;
  color: #42b983;
}

.pattern-card pre {
  background: #2d2d2d;
  color: #a9b7c6;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5rem 0;
  font-size: 0.85rem;
}

.summary-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.summary-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.summary-item h3 {
  margin-top: 0;
  color: white;
  font-size: 1.1rem;
}

.summary-item p {
  margin: 0.5rem 0 0 0;
  line-height: 1.6;
  font-size: 0.9rem;
}

.final-note {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #fff3cd;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
  text-align: center;
  color: #856404;
  font-size: 1rem;
}
</style>

