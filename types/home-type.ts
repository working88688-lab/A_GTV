import type { UserInfo, VideoItem } from '~/types'

export interface RecommendItem {
  id: number
  values: VideoItem[]
  type: number
  title: string
  sub_title: string
}

export interface FanClub {
  clubInfo: {
    notice: string
    month: number
    quarter: number
    year: number
  }
  items: UserInfo[]
  hasJoin: boolean
  selfInfo: {
    expired_at: string
  }
  name: string
}

export interface HomeCategoryItem {
  label: string
  value: string
}

export interface Category {
  name: string
  items: HomeCategoryItem[]
}

// 推荐列表
export interface RecommendList {
  desc: string
  icon: string
  item: VideoItem[]
  name: string
  subName: string
  tabId: number
  type: string
}

// 每日推荐类型
export interface DailyList {
  info: DailyInfo
  list: VideoItem[]
}

export interface DailyInfo {
  day: string
  id: number
  number: number
  status: number
  title: string
  vids: string
}

// 推荐榜单枚举
export enum Rankings {
  GV = 'gv',
  TV = 'tv',
  USER = 'user',
}

// label
export interface TagItem {
  bg_thumb: string
  favorites_num: number
  icon: string
  id: number
  title: string
  work_num: number
}

// 热门icon
export interface HotTypeIcon {
  api: string
  has_sort: number
  icon: string
  name: string
  params: Record<string, string>
  type: string
}
