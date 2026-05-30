<template>
  <div class="user-page">
    <div class="search-bar">
      <el-input v-model="searchForm.keyword" placeholder="用户名/手机号" class="search-input" />
      <el-select v-model="searchForm.role" placeholder="用户角色" class="search-select">
        <el-option label="全部" value="" />
        <el-option label="商户" value="商户" />
        <el-option label="配送员" value="配送员" />
        <el-option label="管理员" value="管理员" />
      </el-select>
      <el-select v-model="searchForm.status" placeholder="状态" class="search-select">
        <el-option label="全部" value="" />
        <el-option label="正常" value="1" />
        <el-option label="禁用" value="0" />
      </el-select>
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
      <el-button type="success" @click="showAddModal = true">新增用户</el-button>
    </div>

    <el-table :data="userList" border class="user-table">
      <el-table-column prop="id" label="用户ID" />
      <el-table-column prop="name" label="用户名" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column prop="role" label="角色">
        <template #default="scope">
          <el-tag :type="getRoleType(scope.row.role)">{{ scope.row.role }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="registerTime" label="注册时间" />
      <el-table-column prop="status" label="状态">
        <template #default="scope">
          <el-switch :value="scope.row.status === 1" @change="toggleStatus(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" @click="viewDetail(scope.row)">详情</el-button>
          <el-button size="small" type="primary" @click="editUser(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteUser(scope.row)">删除</el-button>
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

    <el-dialog title="新增用户" :visible.sync="showAddModal" width="400px">
      <el-form ref="userForm" :model="formData" :rules="rules" label-width="80px">
        <el-form-item label="用户名" prop="name">
          <el-input v-model="formData.name" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role">
            <el-option label="商户" value="商户" />
            <el-option label="配送员" value="配送员" />
            <el-option label="管理员" value="管理员" />
          </el-select>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" type="password" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddModal = false">取消</el-button>
        <el-button type="primary" @click="saveUser">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { mockUsers } from '@/mock/data'

const searchForm = reactive({
  keyword: '',
  role: '',
  status: ''
})

const userList = ref(mockUsers)
const showAddModal = ref(false)
const userForm = ref(null)

const formData = reactive({
  id: '',
  name: '',
  phone: '',
  role: '商户',
  password: ''
})

const rules = {
  name: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const pagination = reactive({
  page: 1,
  size: 10,
  total: mockUsers.length
})

const getRoleType = (role) => {
  const types = {
    '商户': 'primary',
    '配送员': 'success',
    '管理员': 'warning'
  }
  return types[role] || 'default'
}

const handleSearch = () => {
  let data = [...mockUsers]
  if (searchForm.keyword) {
    data = data.filter(o => o.name.includes(searchForm.keyword) || o.phone.includes(searchForm.keyword))
  }
  if (searchForm.role) {
    data = data.filter(o => o.role === searchForm.role)
  }
  if (searchForm.status) {
    data = data.filter(o => o.status === parseInt(searchForm.status))
  }
  userList.value = data
  pagination.total = data.length
  pagination.page = 1
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.role = ''
  searchForm.status = ''
  userList.value = mockUsers
  pagination.total = mockUsers.length
  pagination.page = 1
}

const toggleStatus = (row) => {
  row.status = row.status === 1 ? 0 : 1
  ElMessage.success(row.status === 1 ? '已启用' : '已禁用')
}

const viewDetail = (row) => {
  ElMessage.info(`查看用户详情: ${row.name}`)
}

const editUser = (row) => {
  formData.id = row.id
  formData.name = row.name
  formData.phone = row.phone
  formData.role = row.role
  formData.password = ''
  showAddModal.value = true
}

const deleteUser = (row) => {
  if (confirm(`确定要删除用户 ${row.name} 吗？`)) {
    userList.value = userList.value.filter(u => u.id !== row.id)
    pagination.total = userList.value.length
    ElMessage.success('删除成功')
  }
}

const saveUser = async () => {
  if (!userForm.value) return
  const valid = await userForm.value.validate()
  if (!valid) return

  if (formData.id) {
    const index = userList.value.findIndex(u => u.id === formData.id)
    if (index !== -1) {
      userList.value[index].name = formData.name
      userList.value[index].phone = formData.phone
      userList.value[index].role = formData.role
    }
    ElMessage.success('修改成功')
  } else {
    const newUser = {
      id: 'U' + String(userList.value.length + 1).padStart(3, '0'),
      name: formData.name,
      phone: formData.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
      role: formData.role,
      registerTime: new Date().toISOString().split('T')[0],
      status: 1
    }
    userList.value.unshift(newUser)
    pagination.total = userList.value.length
    ElMessage.success('新增成功')
  }
  showAddModal.value = false
  resetForm()
}

const resetForm = () => {
  formData.id = ''
  formData.name = ''
  formData.phone = ''
  formData.role = '商户'
  formData.password = ''
}

const handleSizeChange = (size) => {
  pagination.size = size
}

const handleCurrentChange = (page) => {
  pagination.page = page
}
</script>

<style scoped>
.user-page {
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

.user-table {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>