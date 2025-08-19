export default {
  // 求片列表
  list: { method: 'post', url: '/api/find/list' },
  // 求片
  wantLook: { method: 'post', url: '/api/find/wantLook' },
  // 求片 榜单
  rank: { method: 'post', url: '/api/find/rank' },
  // 求片 详情
  detail: { method: 'post', url: '/api/find/detail' },
  // 求片 评论
  replyByFind: { method: 'post', url: '/api/find/replyByFind' },
  // 求片 评论 点赞
  praiseReply: { method: 'post', url: '/api/find/praiseReply' },
  // 求片 回复评论
  commentReply: { method: 'post', url: '/api/find/commentReply' },
  // 我的片库
  mvList: { method: 'post', url: '/api/find/mvList' },
  // 推片
  reply: { method: 'post', url: '/api/find/reply' },
  // 追加赏金详情
  appendDetail: { method: 'post', url: '/api/find/appendDetail' },
  // 追加赏金
  appendCoins: { method: 'post', url: '/api/find/appendCoins', showSuccess: true },
}
