import type { ResourceDiscount } from '~/types'

export interface IncomeItem {
  can_withdraw: number
  total_post_coins?: number
  today_post_coins?: number
  rate: number
  post_coins?: number
  today_tui_coins?: number
  total_tui_coins?: string
  tui_coins?: string
  score?: number
  score_total?: number
  today_score?: number
  rule: string
  [key: string]: string | number | undefined
}

export interface AcountInfo {
  account_bank?: string
  account?: number
  name?: string
  uid?: number
  id?: number
  addtime?: number
}

export interface MyInfo {
  center: {
    tips: string
    url: string
    version: string
  }
  uuid: string
  nickname: string
  thumb: string
  thumb_url: string
  vip_level: number
  aff_url_copy: string
  phone: string
  person_signnatrue: string
  aff_code: string
  aff_url: string
  can_join_post: boolean
  aw_tips: string
  invited_url: string
  aff: number
  videos_count: number
  followed: number
  fabulous_count: number
  coins: number
  vip: boolean
  expired_at: number
  invited_by: string
  auth_status: number
  mv_income: number
  post_income: number
  followed_count: number
  taggroup_name: string
  discount_info: ResourceDiscount
  chat_auth: 0 | 1
  club_id: number
  creator: 0 | 1 | 2 | 3 | 4 // 0 缺省 1待审核  2 未通过  3. 禁用 4 正常
  [key: string]: any
}

export interface UserInfo {
  uuid: string
  aff: number
  nickname: string
  is_attention: 0 | 1
  is_follow: boolean
  is_followed: boolean
  vip: boolean
  aff_url: string
  vip_level: number
  expired_str: string
  auth_level: number
  fans_count: number
  videos_count: number
  followed_count: number
  thumb: string
  thumb_url: string
  video_num: number
  coins: number
  auth_status: number
  aff_code: number
  clubInfo: {
    hasJoin: boolean
    id: number
    notice: string
    text: string
    items: string[]
  }
  invited_by: string
  type: 'year' | 'quarter' | 'month'
  followed: number
  fabulous_count: number
  expired_at: string
  mv_income: number
  post_income: number
  taggroup_name: string
  creator_desc: string
  [key: string]: any
}

export interface MediaItem {
  source: string
}

export interface ForumItem {
  id: number
  post_num: number
  view_num: number
  follow_num: number
  name: string
  bg_thumb_full: string
  is_follow: 0 | 1
}

export interface RankUser {
  name: string
  thumb: string
  uuid: string
  hasJoin: boolean
  num: number
  id: number
  date: string
}

export interface ClubFan {
  club_id: number
  user: UserInfo
  exp: number
  type: string
  expired_at: string
  created_at: string
  club: {
    count: number
    id: number
    name: string
    videos_count: number
  }
}

export interface MessageItem {
  thumb?: string
  nickname: string
  description: string
  created_text: string
}

export interface Tiket {
  id: number
  created_at: number
  expired_at: number
  status: number
  used_at: number
  uuid: string
  expired_str: string
}

export interface Feedback {
  id: number
  createdAt?: string
  message?: string
  messageType?: number
  status?: number
  content: string
  thumb_full: string
  reply_content: string
  addtime_str: string
}

export enum IncomeType {
  Video = 'video',
  Post = 'post',
  Proxy = 'proxy',
}
