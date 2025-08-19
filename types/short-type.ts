import type { UserInfo } from './user-type'

export interface DatingDetail {
  id: number
  items: Array<{ url: string }>
  title: string
  cityName: string
  girl_service_type: string
  girl_price: string
  girl_age: number
  girl_height: number
  girl_cup: string
  desc: string
  buy_price: number
  is_pay: 0 | 1
  is_like: 0 | 1
  phone: string
  free_unlock: number
}

export interface DatingComment {
  id: number
  member: UserInfo
  enjoy_str: string
  comment: string
  image_list: Array<{ url: string }>
}
