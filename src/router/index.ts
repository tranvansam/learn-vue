import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'introduction',
      component: () => import('../views/IntroductionView.vue'),
    },
    {
      path: '/props',
      name: 'props',
      component: () => import('../views/PropsView.vue'),
    },
    {
      path: '/emit',
      name: 'emit',
      component: () => import('../views/EmitView.vue'),
    },
    {
      path: '/lifecycle',
      name: 'lifecycle',
      component: () => import('../views/LifecycleView.vue'),
    },
    {
      path: '/directives',
      name: 'directives',
      component: () => import('../views/DirectivesView.vue'),
    },
    {
      path: '/reactivity',
      name: 'reactivity',
      component: () => import('../views/ReactivityView.vue'),
    },
    {
      path: '/router',
      name: 'router',
      component: () => import('../views/RouterView.vue'),
    },
    {
      path: '/computed-watch',
      name: 'computed-watch',
      component: () => import('../views/ComputedWatchView.vue'),
    },
    {
      path: '/tools-concepts',
      name: 'tools-concepts',
      component: () => import('../views/ToolsConceptsView.vue'),
    },
    {
      path: '/state-management',
      name: 'state-management',
      component: () => import('../views/StateManagementView.vue'),
    },
    {
      path: '/syntax-overview',
      name: 'syntax-overview',
      component: () => import('../views/SyntaxOverviewView.vue'),
    },
    {
      path: '/v-model',
      name: 'v-model',
      component: () => import('../views/VModelView.vue'),
    },
    {
      path: '/slots',
      name: 'slots',
      component: () => import('../views/SlotsView.vue'),
    },
    {
      path: '/async-component',
      name: 'async-component',
      component: () => import('../views/AsyncComponentView.vue'),
    },
    {
      path: '/component-structure',
      name: 'component-structure',
      component: () => import('../views/ComponentStructureView.vue'),
    },
    {
      path: '/composables',
      name: 'composables',
      component: () => import('../views/ComposablesView.vue'),
    },
    {
      path: '/provide-inject',
      name: 'provide-inject',
      component: () => import('../views/ProvideInjectView.vue'),
    },
    {
      path: '/project-requirements',
      name: 'project-requirements',
      component: () => import('../views/ProjectRequirementsView.vue'),
    },
    {
      path: '/router-demo',
      component: () => import('../views/RouterView.vue'),
      children: [
        {
          path: '',
          redirect: '/router-demo/home'
        },
        {
          path: 'home',
          name: 'router-home',
          component: () => import('../views/RouterDemoHome.vue'),
        },
        {
          path: 'about',
          name: 'router-about',
          component: () => import('../views/RouterDemoAbout.vue'),
        },
        {
          path: 'contact',
          name: 'router-contact',
          component: () => import('../views/RouterDemoContact.vue'),
        },
        {
          path: 'user/:id',
          name: 'router-user',
          component: () => import('../views/RouterDemoUser.vue'),
        },
        {
          path: 'search',
          name: 'router-search',
          component: () => import('../views/RouterDemoSearch.vue'),
        },
      ],
    },
  ],
})

export default router
