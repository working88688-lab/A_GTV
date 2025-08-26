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

export interface CategoryItem {
  label: string
  value: string
}

export interface Category {
  name: string
  items: CategoryItem[]
}

// 推荐榜单枚举
export enum Rankings {
  GV = 'gv',
  TV = 'tv',
  USER = 'user'
}