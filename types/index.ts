import type { ComponentPublicInstance, MaybeRef, MaybeRefOrGetter } from 'vue'

export * from './api-type'
export * from './app-type'
export * from './banner-type'
export * from './cartoon-type'
export * from './category-type'
export * from './config'
export * from './danmei-type'
export * from './dating-type'
export * from './discovery-type'
export * from './emitter-type'
export * from './global-state'
export * from './home-type'
export * from './login-type'
export * from './nuxt-type'
export * from './permissions-type'
export * from './post-type'
export * from './recharge-type'
export * from './resource-type'
export * from './scandalous-type'
export * from './search-type'
export * from './short-type'
export * from './user-type'
export * from './validator-type'
export * from './video-type'

export interface TabItem {
  id: number
  name: string
  title: string
  type: number | string
  api: string
  api_list: string
  isDefault: boolean
  current: boolean
  cover_full?: string
  key: string
  params?: {
    [key: string]: any
  }
  params_list: {
    [key: string]: any
  }
  value: string
  list?: TabItem[]

  [key: string]: any
}

export interface AdItem {
  type: number
  img_url?: string
  url: string
  id: number
  expired_date?: string
  title?: string
  is_expired?: boolean
  advertise_code?: string
  advertise_location_code?: string
  page_key?: string
  page_name?: string
  ad_slot_name?: string
  ad_type?: string
  creative_id?: string | number
}

export type Local = 'en' | 'zh-cn'

export type OmitUnion<T, U> = T extends U ? T : never

export type VueInstance = ComponentPublicInstance
export type MaybeElementRef<T extends MaybeElement = MaybeElement> = MaybeRef<T>
export type MaybeComputedElementRef<T extends MaybeElement = MaybeElement> = MaybeRefOrGetter<T>
export type MaybeElement = HTMLElement | SVGElement | VueInstance | undefined | null

export type UnRefElementReturn<T extends MaybeElement = MaybeElement> = T extends VueInstance ? Exclude<MaybeElement, VueInstance> : T | undefined
