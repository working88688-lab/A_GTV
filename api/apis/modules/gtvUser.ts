export default {
  // 登录
  login: { method: 'post', url: '/api/users/login' },
  // 注册
  register: { method: 'post', url: '/api/users/register_new' },
  // 获取用户信息
  info: { method: 'post', url: '/api/users/getBaseInfo' },
  // 关注、取关操作
  updateFollow: { method: 'post', url: '/api/users/following' },
  // 更新用户信息
  updateInfo: { method: 'post', url: '/api/users/getBaseInfo' },
  // 查询收益
  userMoney: { method: 'post', url: '/api/proxy/userMoney' },
  // 用户提现
  withdraw: { method: 'post', url: '/api/proxy/withdraw', showSuccess: true },
  // 我的账户
  getAccount: { method: 'post', url: '/api/p/getAccount' },
  // 新增账户
  addAccount: { method: 'post', url: '/api/p/addAccount', showSuccess: true },
  // 删除账户
  delAccount: { method: 'post', url: '/api/p/delAccount', showSuccess: true },
}
