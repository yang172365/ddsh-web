import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/Layout/index.vue'
import Dashboard from '@/views/Dashboard/index.vue'
import OrderList from '@/views/Order/index.vue'
import UserList from '@/views/User/index.vue'
import ProductList from '@/views/Product/index.vue'
import Login from '@/views/Login/index.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/',
    name: 'Layout',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard
      },
      {
        path: 'order',
        name: 'Order',
        component: OrderList
      },
      {
        path: 'user',
        name: 'User',
        component: UserList
      },
      {
        path: 'product',
        name: 'Product',
        component: ProductList
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path === '/login') {
    next()
  } else {
    if (token) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router