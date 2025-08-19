export const SEARCH_HISTORY_KEY = 'SEARCH_HISTORY_KEY'

export const CACHE_KEY = {
  AI_FACE: 'AI_FACE',
  PREVIEW_AI_FACE: 'PREVIEW_AI_FACE',
  CHAT_EDIT_ITEM: 'CHAT_EDIT_ITEM',
  NUDE_RESULT: 'NUDE_RESULT',
  COLLECT: 'COLLECT',
} as const

export const PERMISSION_MAP = {
  picture: '图集',
  contents: '帖子',
} as const

/**
 *
 *
 * const CONF_TIPS = [
    self::RECOMMEND_RANK => "排行榜类型",
    self::RECOMMEND_JX => "精选类型-长视频",
    self::RECOMMEND_SHORT => "短视频类型",
    self::RECOMMEND_QD => "签到类型",
    self::RECOMMEND_UP => "UP主类型",
    self::RECOMMEND_CAT => "分类更多类型",
    self::RECOMMEND_FX => "发现",
    self::RECOMMEND_YP => "约炮",
    self::RECOMMEND_LL => "裸聊",
    self::RECOMMEND_AQ => "暗圈",
    self::RECOMMEND_JYS => "商城" ,
    self::RECOMMEND_FL => "分类-长视频",
    self::RECOMMEND_YY => "幼呦",
    self::RECOMMEND_STAR => "明星",
    self::RECOMMEND_AI_TY => "AI脱衣",
    self::RECOMMEND_ACTIVITY => "活动-领取汤币",
    self::RECOMMEND_ADS => "活动-广告",
    self::RECOMMEND_AI_HL => "AI换脸",
    self::RECOMMEND_RECHARGE_VIP => "VIP充值",
    self::RECOMMEND_RECHARGE_COINS => "汤币充值",
    self::RECOMMEND_AUDIO => "有声",
    self::RECOMMEND_GAME_SALE => "黄游-畅销榜",
    self::RECOMMEND_GAME_HOT => "黄游-最热",
    self::RECOMMEND_GAME_NEW => "黄游-最新",
    self::RECOMMEND_GAME_MOBILE => "黄游-手游",
    self::RECOMMEND_NOVEL_CAT => "小说-分类",
    self::RECOMMEND_NOVEL_NEW => "小说-最新",
    self::RECOMMEND_NOVEL_SERIAL => "小说-连载",
    self::RECOMMEND_NOVEL_END => "小说-完结",
    self::RECOMMEND_PICTURE_SALE => "图集-畅销",
    self::RECOMMEND_PICTURE_NEW => "图集-最新",
    self::RECOMMEND_AUDIO_SALE => "有声-畅销",
    self::RECOMMEND_AUDIO_NEW => "有声-最新",
    self::RECOMMEND_AUDIO_HOT => "有声-热门",


    RECOMMEND_RANK = 1
    RECOMMEND_JX = 2
    RECOMMEND_SHORT = 3
    RECOMMEND_QD = 4
    RECOMMEND_UP = 5
    RECOMMEND_CAT = 6
    RECOMMEND_FX = 7
    RECOMMEND_YP = 8
    RECOMMEND_LL = 9
    RECOMMEND_AQ = 10
    RECOMMEND_JYS = 11
    RECOMMEND_FL = 12
    RECOMMEND_YY = 13
    RECOMMEND_STAR = 14
    RECOMMEND_AI_TY = 15
    RECOMMEND_ACTIVITY = 16
    RECOMMEND_ADS = 17
    RECOMMEND_AI_HL = 18
    RECOMMEND_RECHARGE_VIP = 19
    RECOMMEND_RECHARGE_COINS = 20
    RECOMMEND_AUDIO = 21
    RECOMMEND_GAME_SALE = 40
    RECOMMEND_GAME_HOT = 41
    RECOMMEND_GAME_NEW = 42
    RECOMMEND_GAME_MOBILE = 43
    RECOMMEND_NOVEL_CAT = 50
    RECOMMEND_NOVEL_NEW = 51
    RECOMMEND_NOVEL_SERIAL = 52
    RECOMMEND_NOVEL_END = 53
    RECOMMEND_PICTURE_SALE = 60
    RECOMMEND_PICTURE_NEW = 61
    RECOMMEND_AUDIO_SALE = 71
    RECOMMEND_AUDIO_NEW = 72
    RECOMMEND_AUDIO_HOT = 73
];
 *
 */

export const NAVIGATION_MAP = {
  8: '/dating',
  9: '/dating',
  15: '/ai/home?_index=0',
  18: '/ai/home?_index=1',
  50: '/category?title=小说分类&type=novel',
  74: '/category?title=漫画分类&type=comic',
  78: 'scandalous/rank',
} as const

// 0   => '搜索页',
// 1    => '视频标签列表',
// 2 => '搜索长视频列表',
// 3 => '搜索短视频列表',
// 4  => '搜索图集列表',
// 5    => '搜索小说列表',
// 6     => '搜索帖子列表',
// 7    => '搜索约炮列表',
// 8     => '搜索裸聊列表',
// 9     => '搜索种子列表',
// 10     => '搜索黄油列表',
// 11  => '搜索黑料列表',
export const TIKTOK_HOT_NAV = {
  0: '/search?_index=0',
  1: '/tag?_type=video',
  2: '/search/result?&_index=0',
  3: '/search/result?&_index=1',
  4: '/search/result?&_index=8',
  5: '/search/result?&_index=6',
  6: '/search/result?&_index=3',
  7: '/search/result?&_index=6', // TODO: 没有搜拖约炮接口
  8: '/search/result?&_index=6', // TODO: 没有搜拖约炮接口
  9: '/search?_index=0', // 没有种子
  10: '/search/result?&_index=5',
  11: '/search/result?&_index=2',
} as const

export const NOVEL_SETTING = 'novel-setting'
