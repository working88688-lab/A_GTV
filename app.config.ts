/**
 * 环境配置
 */
export default defineAppConfig({
  title: 'GTV',
  version: '9.3.0',
  // 接口配置
  api: {
    baseURL: 'https://api3.vzabrvru.xyz/pwa.php',
    // baseURL: 'https://pwa.abriyezu.xyz/pwa.php',
    gtvBaseURL: 'https://pwa.abriyezu.xyz/pwa.php',
    withCredentials: false,
    version: '9.3.2',
    gtvVersion: '4.0.0',
    timeout: 30000,
    contentType: 'application/x-www-form-urlencoded',
    lines: ['https://api3.vzabrvru.xyz/pwa.php'],
    // lines: ['https://pwa.gwayapi100.com/pwa.php'],
  },
  // 页面路由
  pages: [
    // 落地页
    {
      name: 'splash',
      path: '/',
      meta: {},
    },
    // 首页
    {
      name: 'home',
      path: '/home',
      meta: {
        keepalive: true,
        bottom: true,
      },
    },
    // 标签详情页
    {
      name: 'label',
      path: '/home/label',
      meta: {
        keepalive: true,
        title: '',
      },
    },
    // 黑料
    {
      name: 'scandalous',
      path: '/scandalous',
      meta: {
        keepalive: true,
        bottom: true,
      },
    },
    {
      name: 'scandalous-rank',
      path: '/scandalous/rank',
      meta: {
        keepalive: true,
        title: '排行榜',
      },
    },
    {
      name: 'scandalous-detail',
      path: '/scandalous/detail',
      meta: {
        title: '黑料详情',
        keepalive: true,
      },
    },
    // 每日推荐 daily-recommend
    {
      name: 'daily-recommend',
      path: '/home/daily-recommend',
      meta: {
        keepalive: true,
        title: '每日推荐',
      },
    },
    // 查询页面
    {
      name: 'filter-page',
      path: '/home/filter-page',
      meta: {
        title: '',
        nav: {
          icon: 'search',
          iconText: '搜索',
          to: '/search?_index=0',
        },
      },
    },
    // 排行榜
    {
      name: 'rankings',
      path: '/home/rankings',
      meta: {
        keepalive: true,
        title: '排行榜',
      },
    },
    // 推荐列表详情页
    {
      name: 'recommend-detail',
      path: '/home/recommend',
      meta: {
        keepalive: true,
        title: '',
      },
    },
    // 正太详情页
    {
      name: 'shota-detail',
      path: '/home/shota',
      meta: {
        keepalive: true,
        title: '',
      },
    },
    {
      name: 'collect',
      path: '/home/collect',
      meta: { title: '精选合集', keepalive: true },
    },
    {
      name: 'collect-detail',
      path: '/home/collect-detail',
      meta: { keepalive: true, title: '' },
    },
    {
      name: 'fan-rank',
      path: '/user/fan-rank',
      meta: {
        keepalive: true,
        title: '榜单',
      },
    },
    {
      name: 'search',
      path: '/search',
      meta: { keepalive: true },
    },
    {
      name: 'search-result',
      path: '/search/result',
      meta: { keepalive: true },
    },

    {
      name: 'post',
      path: '/post',
      meta: { bottom: true, keepalive: true },
    },

    {
      name: 'my',
      path: '/my',
      meta: { bottom: true, keepalive: true },
    },

    {
      name: 'creator',
      path: '/home/creator',
      meta: { title: '创作达人', keepalive: true },
    },

    {
      name: 'lookmv',
      path: '/lookmv',
      meta: { title: '发布求片' },
    },

    {
      name: 'dating',
      path: '/dating',
      meta: { keepalive: true },
    },
    // {
    //   name: 'dating-certify',
    //   path: '/dating/certify',
    //   meta: { title: '约炮认证' },
    // },
    // {
    //   name: 'datedetail',
    //   path: '/dating/detail',
    // },
    {
      name: 'nude-publish',
      path: '/dating/nude-publish',
      meta: { title: '发布裸聊', middleware: 'chat' },
    },
    {
      name: 'nude-success',
      path: '/dating/nude-success',
      meta: { title: '预约成功', middleware: 'chat' },
    },
    {
      name: 'nude-edit',
      path: '/dating/nude-edit',
      meta: { title: '编辑裸聊', middleware: 'chat' },
    },
    {
      name: 'nude-certification',
      path: '/dating/nude-certification',
      meta: { title: '发布裸聊', middleware: 'chat' },
    },
    {
      name: 'nude-store',
      path: '/dating/nude-store',
      meta: { middleware: 'chat', keepalive: true },
    },
    {
      name: 'info',
      path: '/my/info',
      meta: { title: '设置' },
    },
    {
      name: 'edit',
      path: '/my/edit',
      meta: { title: '个人管理' },
    },

    {
      name: 'myshare',
      path: '/share/index',
    },
    {
      name: 'promotion',
      path: '/share/promotion',
    },
    {
      name: 'dcomment',
      path: '/dating/dcomment',
      meta: { title: '发布体验评价' },
    },
    {
      name: 'promotion',
      path: '/share/promotion',
      meta: { title: '推广方法' },
    },

    {
      name: 'records',
      path: '/share/records',
      meta: { title: '邀请记录' },
    },

    {
      name: 'fans',
      path: '/user/fans',
      meta: { title: '粉丝', keepalive: true },
    },
    {
      name: 'follow',
      path: '/user/follow',
      meta: { title: '关注', keepalive: true },
    },
    {
      name: 'fan-rule',
      path: '/user/fan-rule',
      meta: { title: '', keepalive: true },
    },
    {
      name: 'fan-group',
      path: '/user/fan-group',
      meta: { title: '' },
    },

    {
      name: 'daily-pick',
      path: '/discovery/daily-pick',
      meta: { keepalive: true },
    },

    {
      name: 'app-center',
      path: '/my/app-center',
      meta: { title: '应用中心' },
    },
    {
      name: 'my-ticket',
      path: '/my/ticket',
      meta: { title: '我的观影券' },
    },
    {
      name: 'club',
      path: '/my/club',
      meta: { title: '粉丝团', keepalive: true },
    },
    {
      name: 'order',
      path: '/my/order',
      meta: { keepalive: true },
    },

    {
      name: 'notice',
      path: '/my/notice',
      meta: { title: '消息中心', keepalive: true },
    },
    {
      name: 'notice-detail',
      path: '/my/notice-detail',
      meta: { title: '' },
    },
    {
      name: 'announcement',
      path: '/my/announcement',
      meta: {},
    },

    {
      name: 'post-detail',
      path: '/post/detail',
      meta: { title: '帖子详情', keepalive: true },
    },
    {
      name: 'qiupian-detail',
      path: '/post/qiupian',
      meta: { title: '求片' },
    },
    {
      name: 'reward',
      path: '/player/reward',
      meta: { keepalive: true },
    },
    {
      name: 'login',
      path: '/login',
      meta: { title: '登录' },
    },
    {
      name: 'register',
      path: '/register',
      meta: { title: '注册' },
    },
    {
      name: 'updatepwd',
      path: '/my/updatepwd',
      meta: { title: '修改密码' },
    },
    // 兑换码、邀请码
    {
      name: 'code',
      path: '/my/code',
      meta: { title: '' },
    },
    // 保存账号凭证
    {
      name: 'credentials',
      path: '/my/credentials',
      meta: { title: '账号凭证' },
    },
    {
      name: 'user',
      path: '/user',
      meta: { title: '个人主页', keepalive: true },
    },
    // 会员中心
    {
      name: 'vip-center',
      path: '/my/vip',
      meta: {},
    },
    // 我的下载
    {
      name: 'my-download',
      path: '/my/download',
      meta: { title: '我的下载', keepalive: true },
    },
    // 我的视频
    {
      name: 'my-video',
      path: '/my/video',
      meta: { title: '我的视频', keepalive: true },
    },
    {
      name: 'recharge-records',
      path: '/my/recharge-records',
      meta: {},
    },
    {
      name: 'coin-records',
      path: '/my/coin-records',
      meta: { title: '金币明细' },
    },
    {
      name: 'consumptions',
      path: '/my/consumptions',
      meta: {
        keepalive: true,
      },
    },

    {
      name: 'webview',
      path: '/webview',
      meta: { title: '' },
    },
    {
      name: 'player',
      path: '/player',
      meta: { keepalive: true },
    },
    {
      name: 'original-player',
      path: `/original-player`,

      meta: { keepalive: true }
    },
    {
      name: 'customer',
      path: '/user/customer',
      meta: { title: '在线客服' },
    },

    {
      name: 'recharge',
      path: '/my/recharge',
      meta: {
        keepalive: true,
        title: '金币充值',
      },
    },
    {
      name: 'purse',
      path: '/my/purse',
      meta: {},
    },
    {
      name: 'proxy',
      path: '/my/proxy',
      meta: { title: '推广赚钱' },
    },
    {
      name: 'promotion-income',
      path: '/my/promotion-income',
    },
    {
      name: 'my-purchase',
      path: '/my/purchase',
      meta: { title: '我的购买', keepalive: true },
    },
    {
      name: 'my-like',
      path: '/my/like',
      meta: { keepalive: true, title: '我的收藏' },
    },
    {
      name: 'watched',
      path: '/my/watched',
      meta: { keepalive: true, title: '观看历史' },
    },
    {
      name: 'my-post',
      path: '/my/post',
      meta: { keepalive: true, title: '我的圈子' },
    },
    {
      name: 'publish-post',
      path: `/post/publish`,
      meta: { keepalive: true },
    },
    {
      name: 'post-rule',
      path: `/post/rule`,
      meta: {
        keepalive: true,
        title: '发布规则',
      },
    },

    {
      name: 'issues',
      path: '/my/issues',
      meta: { keepalive: true, title: '帮助中心' },
    },
    {
      name: 'cartoon-detail',
      path: '/cartoon/detail',
      meta: { keepalive: true },
    },
    {
      name: 'cartoon-reader',
      path: '/cartoon/reader',
      meta: { keepalive: true },
    },
    {
      name: 'resource',
      path: '/resource',
      meta: { keepalive: true, bottom: true },
    },
    {
      name: 'novel-detail',
      path: '/novel/detail',
      meta: {
        keepalive: true,
        // title: '',
        // nav: {
        //   icon: 'share2',
        //   to: '/share/index',
        // },
      },
    },
    {
      name: 'novel-chapter',
      path: '/novel/chapter',
      meta: {
        keepalive: true,
      },
    },
    {
      name: 'novel-reader',
      path: '/novel/reader',
      meta: {
        title: '',
        keepalive: true,
        nav: {
          // backgroundColor: 'rgba(0, 0, 0, 0.7)'
        },
      },
    },
    {
      name: 'game-detail',
      path: '/game/detail',
      meta: { keepalive: true, title: '' },
    },

    {
      name: 'replace-face',
      path: '/ai/replace-face',
      meta: {
        title: '',
        keepalive: true,
      },
    },
    {
      name: 'ai-record',
      path: '/ai/record',
      meta: {
        keepalive: true,
      },
    },

    {
      name: 'preview-face',
      path: '/ai/preview-face',
      meta: {
        title: '',
      },
    },
    {
      name: 'picture-detail',
      path: '/post/picture',
      meta: {
        keepalive: true,
      },
    },
    // 种子详情页
    {
      name: 'seed-detail',
      path: '/post/seed',
      meta: {
        keepalive: true,
        title: '资源详情',
      },
    },
    {
      name: 'audio-detail',
      path: '/audio/detail',
      meta: {
        keepalive: true,
      },
    },

    {
      name: 'Tag',
      path: '/tag',
      meta: { keepalive: true, title: '' },
    },
    {
      name: 'Series',
      path: '/series',
      meta: { keepalive: true },
    },
    {
      name: 'category',
      path: '/category',
      meta: { keepalive: true, title: '' },
    },

    {
      name: 'post-topic',
      path: '/post/topic',
      meta: { keepalive: true },
    },
    {
      name: 'aw-category',
      path: '/post/category',
      meta: { keepalive: true },
    },

    {
      name: 'add-group',
      path: '/group/add',
      meta: { keepalive: true },
    },
    {
      name: 'nude',
      path: '/dating/nude',
      meta: { keepalive: true },
    },
    {
      name: 'nude-buy',
      path: '/dating/nude-buy',
      meta: { title: '裸聊预约' },
    },
    {
      name: 'tiktok',
      path: '/tiktok',
      meta: { keepalive: true, bottom: true },
    },
    {
      name: 'danmei',
      path: '/danmei',
      meta: { keepalive: true, bottom: true },
    },
    {
      name: 'danmei-tab-list',
      path: '/danmei/danmei-tab-list',
      meta: { title: '耽美' },
    },
    {
      name: 'short-player',
      path: '/short-player',
      meta: { keepalive: true },
    },
    {
      name: 'ai-home',
      path: '/ai/home',
      meta: { title: 'AI换脸', keepalive: true },
    },

    {
      name: 'upgrade',
      path: '/my/upgrade',
      meta: { keepalive: true },
    },

    {
      name: 'blogger',
      path: '/my/blogger',
      meta: { title: '认证官方创作者' },
    },
    {
      name: 'creation',
      path: '/my/creation',
      meta: { keepalive: true },
    },
    {
      name: 'feedback',
      path: '/my/feedback',
      meta: { keepalive: true, title: '意见反馈' },
    },
    {
      name: 'publish-video',
      path: '/video/publish',
      meta: { title: '视频发布', keepalive: true },
    },
    {
      name: 'edit-video',
      path: '/video/edit',
      meta: { title: '编辑视频', keepalive: true },
    },
    {
      name: 'create-club',
      path: '/user/create-club',
      meta: { title: '开通粉丝团', middleware: ['club'] },
    },
    {
      name: 'edit-club',
      path: '/user/edit-club',
      meta: { title: '编辑粉丝团', middleware: ['club'] },
    },
    {
      name: 'level',
      path: '/my/level',
      meta: { title: '等级中心' },
    },

    {
      name: 'user-rank',
      path: '/user/rank',
      meta: { title: '', keepalive: true },
    },

    {
      name: 'user-work',
      path: '/user/work',
      meta: { keepalive: true },
    },
    {
      name: 'user-video',
      path: '/user/video',
      meta: { title: '更多视频', keepalive: true },
    },
    {
      name: 'add-collect',
      path: '/user/add-collect',
      meta: { title: '' },
    },
    // 直播
    {
      name: 'live-home',
      path: '/live/home',
      meta: { title: '直播', keepalive: true },
    },
    // 直播详情
    {
      name: 'live-detail',
      path: '/live/detail',
      // meta: { keepalive: true },
    },
    // 热门分类
    {
      name: 'hot-type',
      path: '/home/type',
      meta: { keepalive: true, title: '热门分类' },
    },
  ],
  // 底部菜单
  tabBar: [
    {
      title: '首页',
      icon: '/images/tabbar/tab-01.png',
      iconselect: '/images/tabbar/tab-01-active.png',
      router: '/home',
    },
    {
      title: '耽美',
      icon: '/images/tabbar/tab-02.png',
      iconselect: '/images/tabbar/tab-02-active.png',
      router: '/danmei',
    },
    {
      title: '二次元',
      icon: '/images/tabbar/tab-03.png',
      iconselect: '/images/tabbar/tab-03-active.png',
      router: '/resource',
    },
    {
      title: '广场',
      icon: '/images/tabbar/tab-04.png',
      iconselect: '/images/tabbar/tab-04-active.png',
      router: '/post',
    },
    {
      title: '我的',
      icon: '/images/tabbar/tab-05.png',
      iconselect: '/images/tabbar/tab-05-active.png',
      router: '/my',
    },
  ],
  tokenKey: '_USER__OAUTHID_',

  splash: {
    aff_code: 'aff_code',
  },
})
