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

}
