<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="Học Vue.js" />

      <nav>
        <RouterLink to="/">Giới thiệu</RouterLink>
        <RouterLink to="/props">Props</RouterLink>
        <RouterLink to="/emit">Emit</RouterLink>
        <RouterLink to="/lifecycle">Lifecycle</RouterLink>
        <RouterLink to="/directives">Directives</RouterLink>
        <RouterLink to="/reactivity">Reactivity</RouterLink>
        <RouterLink to="/router">Router</RouterLink>
        <RouterLink to="/computed-watch">Computed & Watch</RouterLink>
        <RouterLink to="/tools-concepts">Tools & Concepts</RouterLink>
        <RouterLink to="/state-management">Pinia & Vuex</RouterLink>
        <RouterLink to="/syntax-overview">Cú pháp</RouterLink>
        <RouterLink to="/v-model">v-model</RouterLink>
        <RouterLink to="/slots">Slots</RouterLink>
        <RouterLink to="/async-component">Async Component</RouterLink>
        <RouterLink to="/component-structure">Cấu trúc Component</RouterLink>
        <RouterLink to="/composables">Composables</RouterLink>
        <RouterLink to="/provide-inject">Provide/Inject</RouterLink>
        <RouterLink to="/project-requirements">Yêu Cầu Dự Án</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 2024px) {
  header {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem 2rem;
    max-height: none;
  }

  .logo {
    margin: 0 auto 1rem;
  }

  header .wrapper {
    display: flex;
    flex-direction: column;
    align-items: center !important;
    width: 100%;
  }

  nav {
    text-align: center;
    margin-left: 0;
    font-size: 0.9rem;
    padding: 0.5rem 0;
    margin-top: 0.5rem;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.25rem;
  }

  nav a {
    padding: 0.5rem 0.75rem;
    border-left: 1px solid var(--color-border);
    border-bottom: none;
  }

  nav a:first-of-type {
    border-left: 1px solid var(--color-border);
  }
}
</style>
