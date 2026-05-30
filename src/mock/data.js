export const orderStatus = {
  1: '待付款',
  2: '待发货',
  3: '待取货',
  4: '待理货',
  5: '待处理',
  6: '已发货',
  7: '已完成',
  8: '已取消'
}

export const orderStatusColor = {
  1: '#faad14',
  2: '#1890ff',
  3: '#52c41a',
  4: '#722ed1',
  5: '#fa8c16',
  6: '#13c2c2',
  7: '#52c41a',
  8: '#f5222d'
}

export const mockOrders = [
  { id: 'DD20240115001', merchantName: '旺旺超市', status: 2, amount: 285.50, createTime: '2024-01-15 09:30:25', items: 8 },
  { id: 'DD20240115002', merchantName: '便民小店', status: 3, amount: 156.80, createTime: '2024-01-15 10:15:42', items: 5 },
  { id: 'DD20240115003', merchantName: '福旺便利店', status: 4, amount: 420.00, createTime: '2024-01-15 11:20:18', items: 12 },
  { id: 'DD20240115004', merchantName: '好又多超市', status: 1, amount: 89.60, createTime: '2024-01-15 14:45:33', items: 3 },
  { id: 'DD20240115005', merchantName: '社区百货', status: 6, amount: 567.90, createTime: '2024-01-15 15:30:00', items: 15 },
  { id: 'DD20240115006', merchantName: '天天鲜果蔬', status: 7, amount: 188.00, createTime: '2024-01-14 16:20:15', items: 6 },
  { id: 'DD20240115007', merchantName: '兴隆商店', status: 5, amount: 320.50, createTime: '2024-01-15 08:10:55', items: 10 },
  { id: 'DD20240115008', merchantName: '佳美超市', status: 2, amount: 245.00, createTime: '2024-01-15 13:00:40', items: 7 }
]

export const mockUsers = [
  { id: 'U001', name: '张三', phone: '138****1234', role: '商户', registerTime: '2024-01-01', status: 1 },
  { id: 'U002', name: '李四', phone: '139****5678', role: '商户', registerTime: '2024-01-05', status: 1 },
  { id: 'U003', name: '王五', phone: '137****9012', role: '配送员', registerTime: '2024-01-08', status: 1 },
  { id: 'U004', name: '赵六', phone: '136****3456', role: '商户', registerTime: '2024-01-10', status: 0 },
  { id: 'U005', name: '钱七', phone: '135****7890', role: '管理员', registerTime: '2024-01-12', status: 1 },
  { id: 'U006', name: '孙八', phone: '134****2345', role: '商户', registerTime: '2024-01-14', status: 1 },
  { id: 'U007', name: '周九', phone: '133****6789', role: '配送员', registerTime: '2024-01-15', status: 1 },
  { id: 'U008', name: '吴十', phone: '132****0123', role: '商户', registerTime: '2024-01-15', status: 0 }
]

export const mockProducts = [
  { id: 'P001', name: '农夫山泉550ml', category: '饮料', price: 2.00, stock: 500, status: 1, sales: 1250 },
  { id: 'P002', name: '康师傅方便面', category: '食品', price: 4.50, stock: 300, status: 1, sales: 890 },
  { id: 'P003', name: '蒙牛纯牛奶', category: '乳品', price: 58.00, stock: 150, status: 1, sales: 420 },
  { id: 'P004', name: '金龙鱼食用油', category: '粮油', price: 68.00, stock: 80, status: 0, sales: 230 },
  { id: 'P005', name: '维达纸巾', category: '日用品', price: 15.90, stock: 400, status: 1, sales: 678 },
  { id: 'P006', name: '可口可乐330ml', category: '饮料', price: 3.50, stock: 600, status: 1, sales: 1580 },
  { id: 'P007', name: '乐事薯片', category: '食品', price: 8.90, stock: 250, status: 1, sales: 756 },
  { id: 'P008', name: '清扬洗发水', category: '日用品', price: 35.00, stock: 180, status: 1, sales: 342 }
]

export const mockDashboardData = {
  todayOrderCount: 156,
  todayOrderAmount: 45680.00,
  todayUserCount: 23,
  todayProductCount: 89,
  orderTrend: [
    { date: '01-09', count: 89, amount: 25600 },
    { date: '01-10', count: 112, amount: 32100 },
    { date: '01-11', count: 95, amount: 28900 },
    { date: '01-12', count: 134, amount: 38700 },
    { date: '01-13', count: 145, amount: 41200 },
    { date: '01-14', count: 128, amount: 36500 },
    { date: '01-15', count: 156, amount: 45680 }
  ],
  userTrend: [
    { date: '01-09', count: 12 },
    { date: '01-10', count: 18 },
    { date: '01-11', count: 15 },
    { date: '01-12', count: 22 },
    { date: '01-13', count: 25 },
    { date: '01-14', count: 19 },
    { date: '01-15', count: 23 }
  ],
  categorySales: [
    { name: '饮料', value: 35200 },
    { name: '食品', value: 28900 },
    { name: '日用品', value: 18600 },
    { name: '乳品', value: 15400 },
    { name: '粮油', value: 12800 }
  ],
  orderStatusCount: [
    { status: '待付款', count: 23 },
    { status: '待发货', count: 35 },
    { status: '待取货', count: 28 },
    { status: '待理货', count: 18 },
    { status: '已完成', count: 42 },
    { status: '已取消', count: 10 }
  ]
}