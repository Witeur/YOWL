import { createRouter, createWebHistory } from 'vue-router'

import Login from '../pages/login.vue'
import Register from '../pages/register.vue'
import Home from '../pages/home.vue'
import Achievements from '../pages/achievements.vue'
import Settings from '../pages/settings.vue'

const publicPages = ['/', '/login', '/register'];

router.beforeEach((to, from, next) => {
  const authRequired = !publicPages.includes(to.path);
  const token = localStorage.getItem('token'); 

  if (authRequired && !token) {
    return next('/login');
  }

  next();
});


const routes = [
  { path : '/', name: 'home', component : Home},
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/achievements', name: 'achievements', component: Achievements},
  { path: '/settings', name: 'settings', component: Settings}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router