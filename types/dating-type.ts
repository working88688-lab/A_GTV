import type { UserInfo } from '@types'

export interface NudeItem {
  id: number
  title: string
  type_str: string
  thumb_url: string
  buy_num: number
  girl_age: number
  girl_height: number
  girl_cup: string
  girl_tags: string
  girl_weight: number
  girl_pics_url: string[]
  is_like: 0 | 1
  is_pay: 0 | 1
  is_favorite: 0 | 1
  like_num: number
  per_minute_price: number
  girl_service_type: string

  type: 0 | 1

  chatset: Array<{
    name: string
    value: string
    set_id: string
  }>

  descset: Array<{
    name: string
    value: string
    item_id: string
  }>

  status: 0 | 1
  desc: string
  favorites: number

  member?: UserInfo
  contact: string
  contact_type: string
}

export interface NudeTag {
  label: string
  value: string
}

export interface NudeConfig {
  age: number[]
  height: number[]
  cup: string[]
  extend_items: Array<{
    item_id: number
    name: string
    value: number
  }>
  girl_service_type: {
    choose: string
    key: string
    name: string
    tags: NudeTag[]
  }
  max_image: number
  max_video: number
  min_image: number
  min_video: number

  person_release: number

  tags: {
    choose: string
    key: string
    name: string
    tags: NudeTag[]
  }

  tips: string
}
