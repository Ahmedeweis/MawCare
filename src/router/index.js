import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/food',
    name: 'food',
    component: () => import('../views/FoodView.vue')
  },
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router
