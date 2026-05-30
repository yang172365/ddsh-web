<template>
  <div class="order-page">
    <div class="search-bar">
      <el-input v-model="searchForm.keyword" placeholder="订单编号/商户名称" class="search-input" />
      <el-select v-model="searchForm.status" placeholder="订单状态" class="search-select">
        <el-option label="全部" value="" />
        <el-option v-for="(label, value) in orderStatus" :key="value" :label="label" :value="value" />
      </el-select>
      <el-date-picker v-model="searchForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" />
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-num">{{ stats.total }}</span>
        <span class="stat-text">全部订单</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.pending }}</span>
        <span class="stat-text">待处理</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.shipped }}</span>
        <span class="stat-text">已发货</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.completed }}</span>
        <span class="stat-text">已完成</span>
      </div>
    </div>

    <el-table :data="orderList" border class="order-table">
      <el-table-column prop="id" label="订单编号" />
      <el-table-column prop="merchantName" label="商户名称" />
      <el-table-column prop="amount" label="订单金额">
        <template #default="scope">¥{{ scope.row.amount.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="items" label="商品数量" />
      <el-table-column prop="status" label="订单状态">
        <template #default="scope">
          <el-tag :style="{ backgroundColor: orderStatusColor[scope.row.status], color: '#fff' }">
            {{ orderStatus[scope.row.status] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" @click="viewDetail(scope.row)">详情</el-button>
          <el-button size="small" type="primary" @click="handleShip(scope.row)">发货</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.page"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pagination.size"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
      />
    </div>

    <el-dialog title="订单详情" :visible.sync="detailVisible" width="600px">
      <div v-if="currentOrder" class="order-detail">
        <div class="detail-section">
          <h4>基本信息</h4>
          <el-row>
            <el-col :span="12"><span class="detail-label">订单编号：</span>{{ currentOrder.id }}</el-col>
            <el-col :span="12"><span class="detail-label">商户名称：</span>{{ currentOrder.merchantName }}</el-col>
          </el-row>
          <el-row>
            <el-col :span="12"><span class="detail-label">订单金额：</span>¥{{ currentOrder.amount.toFixed(2) }}</el-col>
            <el-col :span="12"><span class="detail-label">订单状态：</span>{{ orderStatus[currentOrder.status] }}</el-col>
          </el-row>
          <el-row>
            <el-col :span="24"><span class="detail-label">创建时间：</span>{{ currentOrder.createTime }}</el-col>
          </el-row>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { mockOrders, orderStatus, orderStatusColor } from '@/mock/data'

const searchForm = reactive({
  keyword: '',
  status: '',
  dateRange: []
})

const orderList = ref(mockOrders)
const detailVisible = ref(false)
const currentOrder = ref(null)

const pagination = reactive({
  page: 1,
  size: 10,
  total: mockOrders.length
})

const stats = computed(() => ({
  total: orderList.value.length,
  pending: orderList.value.filter(o => [1, 2, 3, 4, 5].includes(o.status)).length,
  shipped: orderList.value.filter(o => o.status === 6).length,
  completed: orderList.value.filter(o => o.status === 7).length
}))

const handleSearch = () => {
  let data = [...mockOrders]
  if (searchForm.keyword) {
    data = data.filter(o => o.id.includes(searchForm.keyword) || o.merchantName.includes(searchForm.keyword))
  }
  if (searchForm.status) {
    data = data.filter(o => o.status === parseInt(searchForm.status))
  }
  orderList.value = data
  pagination.total = data.length
  pagination.page = 1
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.status = ''
  searchForm.dateRange = []
  orderList.value = mockOrders
  pagination.total = mockOrders.length
  pagination.page = 1
}

const viewDetail = (row) => {
  currentOrder.value = row
  detailVisible.value = true
}

const handleShip = (row) => {
  if (row.status !== 2) {
    ElMessage.warning('只有待发货订单才能操作发货')
    return
  }
  row.status = 6
  ElMessage.success('发货成功')
}

const handleSizeChange = (size) => {
  pagination.size = size
}

const handleCurrentChange = (page) => {
  pagination.page = page
}
</script>

<style scoped>
.order-page {
  padding: 20px;
}

.search-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  align-items: center;
}

.search-input {
  width: 200px;
}

.search-select {
  width: 150px;
}

.stats-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.stat-item {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-num {
  display: block;
  font-size: 28px;
  font-weight: bold;
  color: #1890ff;
}

.stat-text {
  color: #999;
}

.order-table {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.pagination {
  margin-top: 20px;
  text-align: right;
}

.order-detail {
  padding: 10px;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h4 {
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.detail-label {
  color: #999;
  margin-right: 8px;
}
</style>