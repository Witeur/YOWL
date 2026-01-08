import { createRouter, createWebHistory } from 'vue-router'

import Login from '../pages/login.vue'
import Register from '../pages/register.vue'
import Home from '../pages/home.vue'
import Achievements from '../pages/achievements.vue'

const routes = [
  { path : '/', name: 'home', component : Home},
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/achievements', name: 'achievements', component: Achievements}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router