import type { MediaItem, UserInfo, VideoItem } from '~/types'

export interface PostImageItem {
  id: number
  media_url: string
  cover: string
  type: number
  relate_type: number
  media_url_full: string
}

export interface PostVideoItem {
  id: number
  media_url: string
  cover: string
  type: number
  relate_type: number
  media_url_full: string
}

export interface PostItem {
  id: number
  user: UserInfo
  created_str: string
  is_follow: 0 | 1
  content: string
  imagesFull: MediaItem[]
  is_like: boolean
  is_favorite: boolean
  comment_num: number
  topic: {
    name: string
    id: number
  }
  is_aw: number
  type: number
  look: number
  like: number
  coins: number
  is_best: 0 | 1
  title: string
  mv_info: VideoItem | VideoItem[]
  member: UserInfo
  is_pay: 0 | 1
  unlock_coins: number
  imgs: PostImageItem[]
  videos: PostVideoItem[]
  view_num: number
  like_num: number
  reply_num: number
  comment: string
  created_at: string
  comment_number: number
  photo_num: number
  set_top: 1 | 0
  p_type: 0 | 1 | 2
  is_original: 0 | 1
  is_feature: 0 | 1
  recommends: PostItem[]
  topic_ary: Array<{ id: string, name: string }>
  topics: string
  topic_ids: string
  updated_at: string

  contact: string
}

export interface TopicItem {
  name: string
  view_num: number
  is_follow: 0 | 1
  thumb: string
  bg_thumb: string
  id: number
  post_num: number
  follow_num: number
  intro: string
}

export interface MidConf {
  title: string
  id: string
}

export interface CateItem {
  id: string
  icon: string
  title: string
  work_num: number
  favorites_num: number
  is_follow: 0 | 1
  change_button: 0 | 1
  sub_title: string
  bg_img: string
}
