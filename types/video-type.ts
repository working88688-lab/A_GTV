import type { AdItem, BannerItem, UserInfo } from '~/types'

export interface MvData {
  detail: VideoItem
  banner: AdItem[]
  recommend: VideoItem[]
  collect: {
    row: {
      title: string
      id: number
    }
    list: VideoItem[]
  }

  comment: VideoCommentItem[]

  row: VideoItem
  ads: BannerItem[]
  topic_mv: CollectionItem[]

  topic_info?: {
    id: number
    title: string
  }
  topic: {
    id: number
    user: UserInfo
    year: string
    type: string
    area: string
    like_count: number
    desp: string
    is_like: number
  }
}

export interface CollectItem {
  id: number
  like: number
  video_count: number
  is_top: 0 | 1
  image_url: string
  like_count: number
  title: string
  count: number
  image: string
}

export interface VideoCommentItem {
  id: number
  comment: string
  createdAt: string
  createdAtStr: string
  hasLike: boolean
  like_num: number
  mvID: number
  user: UserInfo
  is_like: boolean
  child: VideoCommentItem[]
  created_at: string
  comments: VideoCommentItem[]
  member: UserInfo
  reply_num: number
}

export interface VideoGroup {
  id: number
  name: string
  sort: number
}

export interface HotConf {
  content: string
  title: string
  font_color: string
  icon: string
  type: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11
}

export interface VideoItem {
  play_url: string
  comment: number
  user: UserInfo
  is_like: 0 | 1 | boolean
  is_aw: 0 | 1
  like: number
  is_top: number
  duration: number | string
  duration_str: string
  rating: number
  title: string
  uid: number
  created_str: string
  coins: number
  tags_list: string[]
  count_like_str: number
  count_like: number
  nickname: string
  mv_type: number
  discount: number
  origin_coins: number
  id: number
  cover_thumb_url: string
  thumb_cover?: string
  is_club: boolean
  is_pay: 0 | 1 | boolean
  isfree: 0 | 1
  is_original: 0 | 1
  is_feature: 0 | 1
  source_240: string
  preview_video: string
  preview_tip: string
  count_comment: number
  member: UserInfo
  count_play_str: string
  created_at: string
  tags: string[]
  count_play: number
  cover: string
  media_url: string
  refresh_at: string
  refresh_text: string

  hot_conf?: HotConf

  short_date: string

  reject_reason: string
  status: number
  self_tag: string
}

export interface TwoColumnItem extends UserInfo {
  items: VideoItem[]
}

export interface FilterPageItem extends VideoItem {
  image_url: string
  play_count: number
  video_count: number
}

export interface CollectionItem {
  coins: number
  id: number
  show_name: string
  std_name: string
  title: string
}

export interface EpisodesItem {

}

export interface VideoPreUpload {
  is_fee: number
  is_maker: number
  price_max: number
  price_strong: string
  price_text: string
  rule: any
  rule_text: string
  tags: string[]
}

export interface VideoEpisode {
  id: number
  name: string
  selected: boolean
  sort: number
}

export interface OriginalItem {
  coins: number
  com_count: number
  cover_full: string
  created_at: string
  id: number
  is_like: 0 | 1
  is_pay: 0 | 1
  is_free: 0 | 1
  play_count: number
  source: string
  preview_video: string
  duration: number | string
  tags: string[]
  tags_list: string[]
  title: string
  video_id: number
  like_count: number
  videos: Array<VideoEpisode>
  user: UserInfo
  video_type_id?: string
  video_type_name?: string
  video_tag_key?: string
}

export interface OriginalData {
  detail: OriginalItem
  ads: AdItem[]
  recommend: OriginalItem[]
  topic_info?: {
    id: number
    title: string
  }
}
