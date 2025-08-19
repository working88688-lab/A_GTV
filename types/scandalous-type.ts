import type { AdItem, UserInfo } from '~/types'

export interface Cate {
  mid: number
  name: string
}

export interface ScandalousListItem {
  title: string
  id: number
  created_at: string
  author: UserInfo
  thumb: string
  category: Cate[]
  is_hot: 0 | 1
  is_new: 0 | 1
  type: number
}

export interface ScandalousDetailData {
  title: string
  id: number
  created_at: string
  author: UserInfo
  txt: string
  category: Cate[]
  view_num: number
  favorite_num: number
  is_favorite: 0 | 1
  comment_num: number
  thumb: string
  is_pay: 0 | 1
  coins: number
  type: 0 | 1 | 2 // 0免费 1VIP 2汤币
  tags: string
  like_num: number
  is_like: 0 | 1
}

export interface ScandalousDetail {
  cur: ScandalousDetailData
  next?: ScandalousDetailData
  prev?: ScandalousDetailData
  bot_banner: AdItem[]
  top_banner: AdItem[]
  recommends: ScandalousDetailData[]
}

export interface CommentItem {
  id: number
  cid: number
  comment: string
  like_num: number
  created_at: string
  user: UserInfo
  comments: CommentItem[]
  is_like: boolean
  reply_num: number

  [key: string]: any
}
