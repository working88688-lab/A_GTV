export default {
  // 视频-发表评论
  pushComment: { method: 'post', url: '/api/mvComment/pushComment', successCode: 251 },
  // 视频点赞
  toggleLike: { method: 'post', url: '/api/mvDetail/like', successCode: 251 },
  // 用卷看片
  checkinTicket: { method: 'post', url: '/api/user/checkinTicket', showError: false, throwError: false },
}
