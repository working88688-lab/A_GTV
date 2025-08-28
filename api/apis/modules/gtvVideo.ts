export default {
  // 视频点赞
  toggleLike: { method: 'post', url: '/api/mv/liking'},

  // 视频详情页推荐 
  getVideoDetailRecommend: {method: 'post', url: '/api/mvnew/detailRecommend'},

  // 视频举报类型 
  getReportType: {method: 'post', url: '/api/mv/report_type'},

  // 视频举报 
  videoReportPush: {method: 'post', url: 'api/mv/report_push'},
}
