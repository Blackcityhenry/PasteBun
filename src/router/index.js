import Home from '@/view.vue/Home.vue'
import Paste from '@/view.vue/Paste.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/paste/:id',
      name: 'Paste',
      component: Paste,
    }
  ],
})

export default router
