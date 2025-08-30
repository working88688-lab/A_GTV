import type { UserInfo, VideoItem } from '~/types'

export interface Dating {
  id: number
  cover: string
  buy_count: number
  girl_tags: string
  girl_age: number
  girl_height: number
  girl_cup: number
  cityName: string
  view: number
  category_subscript: string
  title: string
}

export interface PageTabItem {
  title: string
  id: PageTabId
}

export interface SearchCategoryItem {
  name: string
  data: string[]
}

export interface SearchListState {
  category: SearchCategoryItem[]
}

export enum PageTabId {
  Video,
  Juji,
  User
}

export interface SearchHotRes {
  ads: any[]
  list: SearchCategoryItem[]
}