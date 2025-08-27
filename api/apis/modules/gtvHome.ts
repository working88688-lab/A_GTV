export default {
  // 换一换
  getHomeByCat: { method: 'post', url: '/api/mvnew/homeByCat' },

  // 热门gv排行
  getRankGv: { method: 'post', url: '/api/ranking/gv' },

  // 剧集排行
  getRankTv: { method: 'post', url: '/api/ranking/topic' },

  // 收益达人
  getRankUser: { method: 'post', url: '/api/ranking/profit' },
}