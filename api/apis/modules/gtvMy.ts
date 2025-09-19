export default {
  // 消息分类统计
  getMsgMine: { method: 'post', url: '/api/message/mine' },

  // 反馈类型
  getFeedbackTypes: { method: 'post', url: '/api/system/feedback_reward_types' },

  // 提交反馈
  addFeedback: { method: 'post', url: '/api/system/feedback_reward' },

  // 创作者
  creatorPreCheck: { method: 'post', url: '/api/creator/preCheck' },

  // 制片人信息
  creatorInfo: { method: 'post', url: '/api/creator/info' },
}
