import type { AdItem, BannerItem, HotConf, UserInfo } from '~/types'

export interface Game {
  name: string
  tags: string
  desc: string
  thumb: string
  type: 0 | 1 | 2 | 3
  id: number | string
  coins: number
  favorite_ct: number
  like_count: number
  view_count: number
  buy_fake: number
  comment_count: number
  intro: string
  play_intro: string
  is_pay: 0 | 1
  is_like: 0 | 1
  is_favorite: 0 | 1
  hide_content: Array<{
    name: string
    val: string
  }>
  download_url: string
  medias: Array<{
    cover: string
  }>
}

export interface GameDetail {
  detail: Game
  next?: Game
  previous?: Game
  ads: AdItem[]
  free_num: number
  recommend_list: Game[]
}

export interface Novel {
  author: string
  name: string
  tags: string
  chapter_count: number
  description: string
  thumbnail: string
  thumb_full: string
  is_end: 0 | 1
  type: 0 | 1 | 2
  id: number | string
  coins: number
  favorite_ct: number
  like_count: number
  view_count: number
  comment_count: number
  is_pay: 0 | 1
  is_like: 0 | 1
  is_favorite: 0 | 1
  word_count: number
  updated_at: string
  first_chapter: any
  last_chapter: any

  title: string
  desc: string
  status: number
  rating: number
  created_at: string
  series: number
  story_id: number
  url_full: string
  is_finish: number
  newest_series: number
}

export interface Ai {
  id: number
  coins: number
  thumb: string
  face_thumb: string
  ground: string
  type: 1 | 2
  title: string
  face_thumb_w: number
  face_thumb_h: number
  ground_w: number
  ground_h: number
  thumb_w: number
  thumb_h: number

  strip_thumb: string
  strip_thumb_h: number
  strip_thumb_w: number

  video: string
  cover: string
}

export interface Picture {
  id: number
  coins: number
  view_count: number
  works_num: number
  comment_num: number
  thumb: string
  title: string
  is_pay: 0 | 1
  is_type: 0 | 1 | 2
  is_like: 0 | 1
  is_favorite: 0 | 1
  refresh_at: string
  tags: string
  user: UserInfo
  medias: SeedItem[]
}

export interface SeedItem {
  cover: string
  id: number
  media_url: string
  media_url_full: string
  ori_media_url: string
  pid: number
  thumb_height: number
  thumb_width: number
  type: number
  cover_url_full?: string
  title?: string
  duration?: string | number
  tags_list?: string[]
}

export interface PictureItem {
  id: number
  picture_id: number
  coins: number
  img_url: string
  is_pay: 0 | 1
  title: string
  is_type: 0 | 1
  order: number
  img_height: string
  img_width: string
  _scale?: number
}

export interface AudioItem {
  id: number
  thumbnail: string
  author: string
  is_like: 0 | 1
  is_favorite: 0 | 1
  like_count: number
  is_pay: 0 | 1
  is_recommend: 0 | 1
  type: number
  name: string
  view_count: number
  chapter_count: number
  favorite_count: number
  coins: number
}

export interface AnimeItem {
  play_url: string
  comment: number
  user: UserInfo
  is_like: 0 | 1 | boolean
  is_aw: 0 | 1
  like: number
  is_top: number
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
  thumbnail?: string
  hot_conf?: HotConf
  short_date: string
  reject_reason: string
  status: number
  self_tag: string
  name?: string
  view_count?: string
  cover_full?: string
  play_count:number
  favorite_count?:any
}

export interface AudioChapter {
  id: number
  audio_id: number
  coins: number
  is_pay: 0 | 1
  chapter: number
  m3u8: string
  name: string
  type: 0 | 1 | 2
  duration: number
}

export interface NovelChapter {
  id: number
  novel_id: number
  coins: number
  is_pay: 0 | 1
  chapter: number
  name: string
  type: 0 | 1 | 2
  content: string
  txt: string
}

export interface BaseDataInfo {
  id: number
  thumb_full: string
  title: string
}

export interface StoryItem {
  created_at: string
  series: number
  id: number
  story_id: number
  title: string
  url_full: string
}

export interface StoryData extends BaseDataInfo {
  author: string
  rating: number
  tags_list: string[]
  desc: string
  series: Novel[]
  is_like: 0 | 1
  favorites: number
  coins: number
  is_pay: 0 | 1
  is_finish: 0 | 1
  update_time: string
  now_total: string
  recommend: number
}

export interface SeedResult {
  banners: BannerItem[]
  posts: Picture[]
}

export interface SeedDetail {
  id: number
  user: UserInfo
  created_at: string
  is_follow: 0 | 1
  content: string
  medias: SeedItem[]
  is_like: 0 | 1
  is_favorite: 0 | 1
  comment_num: number
  topic: {
    name: string
    id: number
  }
  coins: number
  set_top: number
  view_num: number
  like_num: number
  is_best: 0 | 1
  title: string
  contact: string
  is_pay: 0 | 1
  price: number
  post_auth: 0 | 1
  cityname: string
  type: number
  photo_num: number
  updated_at: string
  link: string
  secret: string
  extract_code: string
}
