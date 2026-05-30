<template>
  <div class="product-page">
    <div class="search-bar">
      <el-input v-model="searchForm.keyword" placeholder="商品名称" class="search-input" />
      <el-select v-model="searchForm.category" placeholder="商品分类" class="search-select">
        <el-option label="全部" value="" />
        <el-option label="饮料" value="饮料" />
        <el-option label="食品" value="食品" />
        <el-option label="乳品" value="乳品" />
        <el-option label="粮油" value="粮油" />
        <el-option label="日用品" value="日用品" />
      </el-select>
      <el-select v-model="searchForm.status" placeholder="状态" class="search-select">
        <el-option label="全部" value="" />
        <el-option label="上架" value="1" />
        <el-option label="下架" value="0" />
      </el-select>
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
      <el-button type="success" @click="showAddModal = true">新增商品</el-button>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-num">{{ stats.total }}</span>
        <span class="stat-text">全部商品</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.shelves }}</span>
        <span class="stat-text">已上架</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.unshelves }}</span>
        <span class="stat-text">已下架</span>
      </div>
      <div class="stat-item">
        <span class="stat-num">{{ stats.totalSales }}</span>
        <span class="stat-text">总销量</span>
      </div>
    </div>

    <el-table :data="productList" border class="product-table">
      <el-table-column prop="id" label="商品ID" />
      <el-table-column prop="name" label="商品名称" />
      <el-table-column prop="category" label="分类" />
      <el-table-column prop="price" label="价格">
        <template #default="scope">¥{{ scope.row.price.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="stock" label="库存" />
      <el-table-column prop="sales" label="销量" />
      <el-table-column prop="status" label="状态">
        <template #default="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'warning'">
            {{ scope.row.status === 1 ? '上架' : '下架' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" @click="viewDetail(scope.row)">详情</el-button>
          <el-button size="small" type="primary" @click="editProduct(scope.row)">编辑</el-button>
          <el-button size="small" @click="toggleShelves(scope.row)">
            {{ scope.row.status === 1 ? '下架' : '上架' }}
          </el-button>
          <el-button size="small" type="danger" @click="deleteProduct(scope.row)">删除</el-button>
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

    <el-dialog title="新增商品" :visible.sync="showAddModal" width="500px">
      <el-form ref="productForm" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="formData.name" />
        </el-form-item>
        <el-form-item label="商品分类" prop="category">
          <el-select v-model="formData.category">
            <el-option label="饮料" value="饮料" />
            <el-option label="食品" value="食品" />
            <el-option label="乳品" value="乳品" />
            <el-option label="粮油" value="粮油" />
            <el-option label="日用品" value="日用品" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品价格" prop="price">
          <el-input v-model="formData.price" type="number" />
        </el-form-item>
        <el-form-item label="商品库存" prop="stock">
          <el-input v-model="formData.stock" type="number" />
        </el-form-item>
        <el-form-item label="是否上架" prop="status">
          <el-switch v-model="formData.status" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddModal = false">取消</el-button>
        <el-button type="primary" @click="saveProduct">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { mockProducts } from '@/mock/data'

const searchForm = reactive({
  keyword: '',
  category: '',
  status: ''
})

const productList = ref(mockProducts)
const showAddModal = ref(false)
const productForm = ref(null)

const formData = reactive({
  id: '',
  name: '',
  category: '饮料',
  price: 0,
  stock: 0,
  status: true
})

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  price: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
  stock: [{ required: true, message: '请输入商品库存', trigger: 'blur' }]
}

const pagination = reactive({
  page: 1,
  size: 10,
  total: mockProducts.length
})

const stats = computed(() => ({
  total: productList.value.length,
  shelves: productList.value.filter(p => p.status === 1).length,
  unshelves: productList.value.filter(p => p.status === 0).length,
  totalSales: productList.value.reduce((sum, p) => sum + p.sales, 0)
}))

const handleSearch = () => {
  let data = [...mockProducts]
  if (searchForm.keyword) {
    data = data.filter(o => o.name.includes(searchForm.keyword))
  }
  if (searchForm.category) {
    data = data.filter(o => o.category === searchForm.category)
  }
  if (searchForm.status) {
    data = data.filter(o => o.status === parseInt(searchForm.status))
  }
  productList.value = data
  pagination.total = data.length
  pagination.page = 1
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.category = ''
  searchForm.status = ''
  productList.value = mockProducts
  pagination.total = mockProducts.length
  pagination.page = 1
}

const viewDetail = (row) => {
  ElMessage.info(`查看商品详情: ${row.name}`)
}

const editProduct = (row) => {
  formData.id = row.id
  formData.name = row.name
  formData.category = row.category
  formData.price = row.price
  formData.stock = row.stock
  formData.status = row.status === 1
  showAddModal.value = true
}

const toggleShelves = (row) => {
  row.status = row.status === 1 ? 0 : 1
  ElMessage.success(row.status === 1 ? '已上架' : '已下架')
}

const deleteProduct = (row) => {
  if (confirm(`确定要删除商品 ${row.name} 吗？`)) {
    productList.value = productList.value.filter(p => p.id !== row.id)
    pagination.total = productList.value.length
    ElMessage.success('删除成功')
  }
}

const saveProduct = async () => {
  if (!productForm.value) return
  const valid = await productForm.value.validate()
  if (!valid) return

  if (formData.id) {
    const index = productList.value.findIndex(p => p.id === formData.id)
    if (index !== -1) {
      productList.value[index].name = formData.name
      productList.value[index].category = formData.category
      productList.value[index].price = formData.price
      productList.value[index].stock = formData.stock
      productList.value[index].status = formData.status ? 1 : 0
    }
    ElMessage.success('修改成功')
  } else {
    const newProduct = {
      id: 'P' + String(productList.value.length + 1).padStart(3, '0'),
      name: formData.name,
      category: formData.category,
      price: formData.price,
      stock: formData.stock,
      status: formData.status ? 1 : 0,
      sales: 0
    }
    productList.value.unshift(newProduct)
    pagination.total = productList.value.length
    ElMessage.success('新增成功')
  }
  showAddModal.value = false
  resetForm()
}

const resetForm = () => {
  formData.id = ''
  formData.name = ''
  formData.category = '饮料'
  formData.price = 0
  formData.stock = 0
  formData.status = true
}

const handleSizeChange = (size) => {
  pagination.size = size
}

const handleCurrentChange = (page) => {
  pagination.page = page
}
</script>

<style scoped>
.product-page {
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
  color: #52c41a;
}

.stat-text {
  color: #999;
}

.product-table {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>