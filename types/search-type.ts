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
  hotSearch: Array<any>
  recommend: Array<any>
  rankingList: Array<any>
  pageTab: PageTabItem[]
  category: SearchCategoryItem[]
  pageStatus: 1 | 2 
  pageTabActive: number
}

export enum PageTabId {
  Video,
  Juji,
  User
}