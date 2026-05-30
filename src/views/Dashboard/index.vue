<template>
  <div class="dashboard">
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon order-icon">
          <el-icon><component :is="icons.ShoppingCart" /></el-icon>
        </div>
        <div class="stat-info">
          <p class="stat-value">{{ dashboardData.todayOrderCount }}</p>
          <p class="stat-label">今日订单</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amount-icon">
          <el-icon><component :is="icons.Wallet" /></el-icon>
        </div>
        <div class="stat-info">
          <p class="stat-value">¥{{ dashboardData.todayOrderAmount.toLocaleString() }}</p>
          <p class="stat-label">今日销售额</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon user-icon">
          <el-icon><component :is="icons.User" /></el-icon>
        </div>
        <div class="stat-info">
          <p class="stat-value">{{ dashboardData.todayUserCount }}</p>
          <p class="stat-label">新增用户</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon product-icon">
          <el-icon><component :is="icons.Goods" /></el-icon>
        </div>
        <div class="stat-info">
          <p class="stat-value">{{ dashboardData.todayProductCount }}</p>
          <p class="stat-label">在售商品</p>
        </div>
      </div>
    </div>

    <div class="charts-row">
      <div class="chart-card">
        <div class="chart-header">
          <h3>订单趋势</h3>
          <el-select v-model="orderTimeRange" size="small" class="time-select">
            <el-option label="近7天" value="7" />
            <el-option label="近30天" value="30" />
          </el-select>
        </div>
        <div ref="orderTrendChart" class="chart"></div>
      </div>
      <div class="chart-card">
        <div class="chart-header">
          <h3>用户增长</h3>
        </div>
        <div ref="userTrendChart" class="chart"></div>
      </div>
    </div>

    <div class="charts-row">
      <div class="chart-card">
        <div class="chart-header">
          <h3>分类销售占比</h3>
        </div>
        <div ref="categoryChart" class="chart"></div>
      </div>
      <div class="chart-card">
        <div class="chart-header">
          <h3>订单状态分布</h3>
        </div>
        <div ref="statusChart" class="chart"></div>
      </div>
    </div>

    <div class="recent-orders">
      <div class="chart-header">
        <h3>最新订单</h3>
        <el-button type="primary" size="small" @click="goToOrder">查看全部</el-button>
      </div>
      <el-table :data="recentOrders" border>
        <el-table-column prop="id" label="订单编号" />
        <el-table-column prop="merchantName" label="商户名称" />
        <el-table-column prop="amount" label="订单金额">
          <template #default="scope">¥{{ scope.row.amount.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="status" label="订单状态">
          <template #default="scope">
            <el-tag :style="{ backgroundColor: orderStatusColor[scope.row.status], color: '#fff' }">
              {{ orderStatus[scope.row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" />
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, markRaw } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { ShoppingCart, Briefcase, User, Box } from '@element-plus/icons-vue'
import { mockDashboardData, mockOrders, orderStatus, orderStatusColor } from '@/mock/data'

const router = useRouter()
const icons = {
  ShoppingCart: markRaw(ShoppingCart),
  Wallet: markRaw(Briefcase),
  User: markRaw(User),
  Goods: markRaw(Box)
}

const dashboardData = ref(mockDashboardData)
const orderTimeRange = ref('7')
const recentOrders = ref(mockOrders.slice(0, 5))

const orderTrendChart = ref(null)
const userTrendChart = ref(null)
const categoryChart = ref(null)
const statusChart = ref(null)

let orderChartInstance = null
let userChartInstance = null
let categoryChartInstance = null
let statusChartInstance = null

const initCharts = () => {
  if (orderTrendChart.value) {
    orderChartInstance = echarts.init(orderTrendChart.value)
    const orderOption = {
      tooltip: { trigger: 'axis' },
      legend: { data: ['订单数', '销售额'] },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: dashboardData.value.orderTrend.map(i => i.date) },
      yAxis: [{ type: 'value', name: '订单数' }, { type: 'value', name: '销售额(元)' }],
      series: [
        { name: '订单数', type: 'bar', data: dashboardData.value.orderTrend.map(i => i.count) },
        { name: '销售额', type: 'line', yAxisIndex: 1, data: dashboardData.value.orderTrend.map(i => i.amount) }
      ]
    }
    orderChartInstance.setOption(orderOption)
  }

  if (userTrendChart.value) {
    userChartInstance = echarts.init(userTrendChart.value)
    const userOption = {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: dashboardData.value.userTrend.map(i => i.date) },
      yAxis: { type: 'value', name: '用户数' },
      series: [{ name: '新增用户', type: 'line', smooth: true, data: dashboardData.value.userTrend.map(i => i.count) }]
    }
    userChartInstance.setOption(userOption)
  }

  if (categoryChart.value) {
    categoryChartInstance = echarts.init(categoryChart.value)
    const categoryOption = {
      tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
      series: [{ type: 'pie', radius: ['40%', '70%'], data: dashboardData.value.categorySales }]
    }
    categoryChartInstance.setOption(categoryOption)
  }

  if (statusChart.value) {
    statusChartInstance = echarts.init(statusChart.value)
    const statusOption = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', data: dashboardData.value.orderStatusCount.map(i => i.status) },
      series: [{ type: 'bar', data: dashboardData.value.orderStatusCount.map(i => i.count) }]
    }
    statusChartInstance.setOption(statusOption)
  }
}

const goToOrder = () => {
  router.push('/order')
}

const handleResize = () => {
  orderChartInstance?.resize()
  userChartInstance?.resize()
  categoryChartInstance?.resize()
  statusChartInstance?.resize()
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', handleResize)
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #fff;
}

.order-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.amount-icon {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.user-icon {
  background: linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%);
}

.product-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #999;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-header h3 {
  font-size: 16px;
  color: #333;
}

.time-select {
  width: 100px;
}

.chart {
  height: 280px;
}

.recent-orders {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
</style>