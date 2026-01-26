/**
 * 环境配置
 */
export default defineAppConfig({
  title: 'GTV',
  version: '4.0.2',
  // 接口配置
  api: {
    baseURL: 'https://pwa.pmlrdipi.cc/pwa.php',
    withCredentials: false,
    version: '4.0.2',
    timeout: 30000,
    contentType: 'application/x-www-form-urlencoded',
    lines: ['https://pwa.pmlrdipi.cc/pwa.php'],
  },
  // 页面路由
  pages: [
    // 启动页
    {
      name: 'splash',
      path: '/',
      meta: { trackPageName: '启动页'},
    },
    // 首页
    {
      name: 'home',
      path: '/home',
      meta: {
        keepalive: true,
        bottom: true,
        trackPageName: '首页'
      },
    },
    // 标签详情页
    {
      name: 'label',
      path: '/home/label',
      meta: {
        keepalive: true,
        title: '',
        trackPageName: '标签详情'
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
        trackPageName: '分类查询'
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
        trackPageName: '推荐列表详情'
      },
    },
    // 正太详情页
    {
      name: 'shota-detail',
      path: '/home/shota',
      meta: {
        keepalive: true,
        title: '',
        trackPageName: '正太详情'
      }
    },
    {
      name: 'search',
      path: '/search',
      meta: { keepalive: true, trackPageName: '搜索' },
    },
    {
      name: 'search-result',
      path: '/search/result',
      meta: { keepalive: true, trackPageName: '搜索结果' },
    },

    {
      name: 'post',
      path: '/post',
      meta: { bottom: true, keepalive: true, trackPageName: '广场' }
    },

    {
      name: 'my',
      path: '/my',
      meta: { bottom: true, keepalive: true, trackPageName: '我的' }
    },
    {
      name: 'info',
      path: '/my/info',
      meta: { title: '设置' },
    },
    {
      name: 'edit',
      path: '/my/edit',
      meta: { title: '编辑资料' },
    },
    {
      name: 'myshare',
      path: '/share/index',
      meta: { trackPageName: '分享' }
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
      meta: { title: '', trackPageName: '通知详情'}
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
      meta: {  title: '', trackPageName: '兑换码&邀请码'}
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
      meta: {trackPageName: '会员中心'},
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
      meta: {trackPageName: '充值记录'}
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
        trackPageName: '消费明细'
      },
    },

    {
      name: 'webview',
      path: '/webview',
      meta: {  title: '', trackPageName: 'webview' },
    },
    {
      name: 'player',
      path: '/player',
      meta: { keepalive: true, trackPageName: '视频详情' },
    },
    {
      name: 'original-player',
      path: `/original-player`,
      meta: { keepalive: true, trackPageName: '视频详情' },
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
      name: 'my-income',
      path: '/my/income',
      meta: { keepalive: true, trackPageName: '收入详情' },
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
      meta: { keepalive: true, title: '我的帖子' },
    },
    {
      name: 'publish-post',
      path: `/post/publish`,
      meta: { keepalive: true, trackPageName: '帖子发布' },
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
      name: 'withdraw-record',
      path: `/my/withdraw-record`,
      meta: {
        title: '提现记录',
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
      meta: { keepalive: true, trackPageName: '漫画详情' },
    },
    {
      name: 'cartoon-reader',
      path: '/cartoon/reader',
      meta: { keepalive: true, trackPageName: '漫画阅读' },
    },
    {
      name: 'resource',
      path: '/resource',
      meta: { keepalive: true, bottom: true, trackPageName: '二次元' },
    },
    {
      name: 'novel-detail',
      path: '/novel/detail',
      meta: {
        keepalive: true,
        trackPageName: '小说详情'
      },
    },
    {
      name: 'novel-reader',
      path: '/novel/reader',
      meta: {
        title: '',
        keepalive: true,
        trackPageName: '小说阅读'
      },
    },
    {
      name: 'game-detail',
      path: '/game/detail',
      meta: { keepalive: true, title: '', trackPageName: '黄游详情' },
    },

    {
      name: 'replace-face',
      path: '/ai/replace-face',
      meta: {
        title: '记录',
        trackPageName: '图片换脸',
        keepalive: true,
      },
    },
    {
      name: 'ai-record',
      path: '/ai/record',
      meta: {
        keepalive: true,
        trackPageName: '我的记录'
      },
    },

    {
      name: 'preview-face',
      path: '/ai/preview-face',
      meta: {
        title: '',
        trackPageName: '换脸预览'
      },
    },
    {
      name: 'picture-detail',
      path: '/post/picture',
      meta: {
        keepalive: true,
        trackPageName: '图集详情'
      },
    },
    // 种子详情页
    {
      name: 'seed-detail',
      path: '/post/seed',
      meta: {
        keepalive: true,
        title: '种子详情',
      },
    },
    {
      name: 'Tag',
      path: '/tag',
      meta: { keepalive: true, title: '', trackPageName: '标签' },
    },
    // 取query?.title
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
      name: 'danmei',
      path: '/danmei',
      meta: { keepalive: true, bottom: true, trackPageName: '耽美' },
    },
    {
      name: 'danmei-tab-list',
      path: '/danmei/danmei-tab-list',
      meta: { title: '耽美' },
    },
    {
      name: 'ai-home',
      path: '/ai/home',
      meta: { title: 'AI换脸', keepalive: true, nav: {
        rightTitle: '记录',
        to: '/ai/record?_index=2',
      } },
    },
    {
      name: 'creation',
      path: '/my/creation',
      meta: { keepalive: true, trackPageName: '加入创作者' },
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
      meta: { trackPageName: '直播详情' },
    },
    // 热门分类
    {
      name: 'hot-type',
      path: '/home/type',
      meta: { keepalive: true, title: '热门分类' },
    },

    // AI
    {
      name: 'ai-index',
      path: '/ai/index',
      meta: { title: 'AI科技', nav: {
        rightTitle: '我的记录',
        to: '/ai/record',
      }, keepalive: true },
    },
    {
      name: 'ai-magic',
      path: '/ai/magic',
      meta: { title: 'AI魔法', keepalive: true },
    },
    {
      name: 'ai-undressing',
      path: '/ai/undressing',
      meta: { title: 'AI去衣', keepalive: true },
    },
    {
      name: 'embedPlayer',
      path: '/embedPlayer',
      meta: {
        keepalive: true,
        title: '视频播放',
      },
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
