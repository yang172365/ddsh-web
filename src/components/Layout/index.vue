<template>
  <div class="layout-container">
    <aside class="sidebar">
      <div class="logo">
        <span class="logo-text">商家后台</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        class="sidebar-menu"
        mode="vertical"
        background-color="#001529"
        text-color="#fff"
        active-text-color="#1890ff"
        @select="handleMenuSelect"
      >
        <el-menu-item index="/dashboard">
          <el-icon><component :is="icons.Dashboard" /></el-icon>
          <span>数据看板</span>
        </el-menu-item>
        <el-menu-item index="/order">
          <el-icon><component :is="icons.ShoppingCart" /></el-icon>
          <span>订单管理</span>
        </el-menu-item>
        <el-menu-item index="/user">
          <el-icon><component :is="icons.User" /></el-icon>
          <span>用户管理</span>
        </el-menu-item>
        <el-menu-item index="/product">
          <el-icon><component :is="icons.Goods" /></el-icon>
          <span>商品管理</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <main class="main-content">
      <header class="header">
        <div class="header-left">
          <button class="toggle-btn" @click="toggleSidebar">
            <el-icon><component :is="icons.Menu" /></el-icon>
          </button>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="user-info">
              <el-icon><component :is="icons.User" /></el-icon>
              <span>管理员</span>
              <el-icon class="arrow-icon"><component :is="icons.ArrowDown" /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="logout">
                  <el-icon><component :is="icons.Logout" /></el-icon>
                  <span>退出登录</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>
      <div class="content-wrapper">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, markRaw } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { PieChart, ShoppingCart, User, Box, Menu, ArrowDown, CircleClose } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const icons = {
  Dashboard: markRaw(PieChart),
  ShoppingCart: markRaw(ShoppingCart),
  User: markRaw(User),
  Goods: markRaw(Box),
  Menu: markRaw(Menu),
  ArrowDown: markRaw(ArrowDown),
  Logout: markRaw(CircleClose)
}

const activeMenu = computed(() => route.path)

const handleMenuSelect = (index) => {
  router.push(index)
}

const toggleSidebar = () => {
  const sidebar = document.querySelector('.sidebar')
  sidebar.classList.toggle('collapsed')
}

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 200px;
  background: #001529;
  color: #fff;
  transition: width 0.3s;
  flex-shrink: 0;
}

.sidebar.collapsed {
  width: 64px;
}

.logo {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #002140;
}

.logo-text {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
}

.sidebar.collapsed .logo-text {
  display: none;
}

.sidebar-menu {
  border-right: none;
  height: calc(100% - 64px);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  height: 64px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.toggle-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #666;
  cursor: pointer;
  padding: 8px;
  margin-right: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #666;
  padding: 8px 12px;
  border-radius: 4px;
}

.user-info:hover {
  background: #f5f5f5;
}

.arrow-icon {
  font-size: 14px;
}

.content-wrapper {
  flex: 1;
  overflow-y: auto;
  background: #f5f5f5;
}
</style>