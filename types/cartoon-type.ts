
export interface BaseCard {
  id: number
  thumb: string
  title: string
  is_free: number
  finished?: number
  finished_str?: string
  tip1?: string
  coins?: number
  view_money?: number
  views_count_str?: string
  sub_tips?: string
  thumb_full: string
  is_finish: 0 | 1
  rating?: string | number
}

export interface SeryItem {
  episode: number
  from: number
  id: number
  pid: number
  episode_title: string
  is_free: number
  is_pay: number
  view_money: number
}

export interface CartoonChapter {
  pid: number
  episode: number
  episode_title?: string
  is_pay?: 0 | 1
  is_free: 0 | 1 | 2
  view_money?: number
  local_free?: boolean
}

export interface CartoonData {
  id: number
  author: string
  rating: number
  tags_list: string[]
  description: string
  series: CartoonChapter[]
  is_like: number
  favorites: number
  coins: number
  is_pay: 0 | 1
  is_finish: 0 | 1
  is_favorite: 0 | 1
  sub_tips: string
  newest_series: string
  thumb: string
  title: string
  categories: string
  views_count_str?: string
  likes_count_str?: string
  finished: 0 | 1
  update_time: string
  view_money: number
  is_free: 0 | 1 | 2
  tags: string
  finished_str: string
  recommend?: number
  status?: number
  refresh_at?: string
  from: number
  now_total?: number
  from_episode?: number
  thumb_full: string
}
