// import type { Method } from 'axios'
// import type { AxiosRequestConfig } from 'axios'
import type { AxiosRequestConfig } from 'axios'

export interface Result<T> {
  data: T
  status: number
  crypt: boolean
  isVV: boolean
  msg: string
  needLogin: boolean
}

export interface AxiosCustomRequestConfig {
  showError?: boolean // 新增是否在请求失败时 toast 接口信息
  showSuccess?: boolean // 新增是否在接口请求成功 toast 接口信息
  throwError?: boolean // 新增是否在请求失败时直接 reject 接口信息
  successCode?: number // 新增接口是否请求成功判断 code 可配置
  imgDomain?: string // 图片域名
  signKey?: string // 加密key
  publicUrl?: string
}

export interface UnionAxiosRequestConfig extends AxiosRequestConfig {
  axiosConfig?: AxiosCustomRequestConfig
}

export type MyAxiosResponse<T> = Promise<Result<T>>

export type IApi<T, D> = <T, D = any>(config: D) => MyAxiosResponse<Array<T>>

export type ApiLike<T = any, D = any> = IApi<T, D>

export interface PageConfig {
  page?: number
  size?: number
  limit?: number
}

export interface RequestConfig {
  method: string
  url: string
  mapping?: Record<string, unknown>
}
export interface RequestItem {
  [key: string]: RequestConfig | Record<string, RequestConfig>
}

export type PromisifyApi<T extends RequestItem, R = any> = {
  [K in keyof T]: T[K] extends RequestConfig
    ? (...args: any[]) => Promise<Result<R>>
    : T[K] extends Record<string, RequestConfig>
      ? {
          [P in keyof T[K]]: (...args: any[]) => Promise<Result<R>>
        }
      : never
}

export interface BaseFetchOption {
  params?: Record<any, any>
  immediate?: boolean
  fields?: string
  subFields?: string
  success?: (...args: any[]) => void
  refreshed?: (...args: any[]) => void
  before_refresh?: (...args: any[]) => void
  routeQueries?: string[]
  useShallowRef?: boolean
  keepAlive?: boolean
  axiosConfig?: AxiosCustomRequestConfig
}

export interface FetchOption<T = any, D = any> extends BaseFetchOption {
  api: ApiLike<T, D> | string
}

export interface FetchListOption<T = any, D = any> extends BaseFetchOption {
  api?: ApiLike<T, D> | string
  startRefreshEmptyData?: boolean // 刷新时是否先清空历史数据
  usePageSize?: boolean // 是否开启分页大小，有的接口不支持
  loadingWhenRefresh?: boolean
  useRestData?: boolean
}

export interface DFetchListOption<T = any, D = any> extends BaseFetchOption {
  api: ApiLike<T, D> | string
  startRefreshEmptyData?: boolean // 刷新时是否先清空历史数据
  usePageSize?: boolean // 是否开启分页大小，有的接口不支持
  loadingWhenRefresh?: boolean
  useRestData?: boolean
}
