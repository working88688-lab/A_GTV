/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-11-13 15:20:50
 * @Description: 自定义列表类请求
 */
import type { FetchListOption, PageConfig, Result } from '~/types'

import { get } from 'lodash-es'

function _getData<T>(
  data: Array<T> | Record<string, any>,
  field: string,
  subFields = ''
): T[] {
  if (Array.isArray(data)) return data
  const fieldData = get(data, field, undefined)
  if (fieldData === undefined || fieldData === null) return []
  if (subFields) {
    const subData = get(fieldData, subFields, [])
    return Array.isArray(subData) ? subData : []
  }
  return Array.isArray(fieldData) ? fieldData : []
}

function getRawParams(_params?: Record<string, unknown>) {
  const params = _params || {}
  return Object.keys(params).reduce(
    (acc, cur) => {
      const value = params[cur]

      acc[cur] = isRef(value) ? value.value : value
      return acc
    },
    {} as Record<string, unknown>,
  )
}

function getReactiveParams(_params?: Record<string, unknown>) {
  const params = _params || {}
  return Object.keys(params).reduce(
    (acc, cur) => {
      const value = params[cur]
      if (isRef(value)) {
        acc.push(value)
      }
      return acc
    },
    [] as Array<Ref<any>>,
  )
}

function handle_route_query(arr: Array<string>, res: any, route: any) {
  arr.forEach((item) => {
    const keys = item.split(':')
    if (keys.length > 1) {
      res[keys[1]] = route.query[keys[0]]
    }
    else {
      res[item] = route.query[item]
    }
  })
}

function get_rest_data(res: any, field: string) {
  const keys = Object.keys(res)
  const len = keys.length
  const result = {} as any
  for (let i = 0; i < len; i++) {
    const key = keys[i]
    if (key === field) {
      break
    }
    result[key] = res[key]
  }

  return result
}
export function useFetchGtvList<T>(options: FetchListOption) {
  return useFetchList<T>(options, true)
}
export function useFetchList<T>({
  api: _api,
  params,
  success,
  before_refresh,
  immediate,
  routeQueries,
  fields = 'list',
  subFields = '',
  startRefreshEmptyData = false,
  usePageSize = false,
  useShallowRef = true,
  useRestData = false,
  axiosConfig = {},
}: FetchListOption, gtvApi = false) {
  const route = useRoute()
  let latestRequest = 0
  const MAX_PAGE_SIZE = params?.size ?? 1
  const isReady = ref(false)
  const effect = ref(false)
  const loading = ref(false) // 请求中
  const refreshing = ref(false) // 下啦刷新中
  const isEnd = ref(false) // 接口是否还有数据
  const data = useShallowRef ? shallowRef<T[]>([]) : ref<T[]>([]) // 当前请求结果
  const listData = useShallowRef ? shallowRef<T[]>([]) : ref<T[]>([]) // 所有请求结果
  const restData = shallowRef<any[]>([])
  const __ = useNuxtApp()
  const http = gtvApi ? __.$Api.createGtvApi : __.$Api.createApi
  const api
  = typeof _api === 'string'
    ? http({ url: _api, method: 'post', axiosConfig })
    : _api

  const result = useShallowRef
    ? shallowRef<Result<T>>({} as unknown as Result<T>)
    : ref<Result<T>>({} as unknown as Result<T>)
  const _reactiveParams = getReactiveParams(params)

  let page: PageConfig = usePageSize
    ? {
        page: 1,
        size: params?.size ?? MAX_PAGE_SIZE,
        limit: params?.size ?? MAX_PAGE_SIZE,
      }
    : { page: 1 }
  const isEmpty = computed(() => {
    return listData.value.length === 0
  }) // 请求是否为空
  const execute = async (_params: any = {}) => {
    const currentRequest = Date.now()
    latestRequest = currentRequest
    try {
      loading.value = true
      const combineParams = {
        ...page,
        ...getRawParams({ ...params, ..._params }),
      }
      if (routeQueries) {
        await _sleep()

        handle_route_query(routeQueries, combineParams, route)
      }

      const res = await api!<T>(combineParams)
      if (latestRequest === currentRequest) {
        const _data = _getData(res.data, fields, subFields)
        // @ts-ignore
        data.value = [..._data]
        // @ts-ignore
        listData.value = [...listData.value, ..._data]

        if (useRestData) {
          restData.value.push(get_rest_data(res.data, fields))
        }
        const maxSize = page.size || MAX_PAGE_SIZE
        isEnd.value = _data.length < maxSize || !_data.length

        // @ts-ignore
        page.page += 1
        // @ts-ignore
        result.value = { ...res }
        success?.(result.value)
        return res
      }
    }
    catch (error) {
      return Promise.reject(error)
    }
    finally {
      nextTick(() => {
        loading.value = false
        isReady.value = true
      })
    }
  }

  const refresh = async (_params: any = {}) => {
    const currentRequest = Date.now()
    latestRequest = currentRequest
    before_refresh?.()
    try {
      loading.value = true
      isEnd.value = false
      if (startRefreshEmptyData) {
        listData.value = []
      }
      page.page = 1
      const combineParams = {
        ...page,
        ...getRawParams({ ...params, ..._params }),
      }
      if (routeQueries) {
        await _sleep()
        handle_route_query(routeQueries, combineParams, route)
      }

      const res = await api!<T>(combineParams)
      if (latestRequest === currentRequest) {
        // @ts-ignore
        page.page += 1
        const _data = _getData(res.data, fields)
        listData.value = []
        // @ts-ignore
        data.value = [..._data]
        // @ts-ignore
        listData.value = [..._data]
        // @ts-ignore
        result.value = { ...res }
        if (useRestData) {
          restData.value = [get_rest_data(res.data, fields)]
        }
        const maxSize = page.size || MAX_PAGE_SIZE
        isEnd.value = _data.length < maxSize
        success?.(result.value)
        // refreshed?.(result.value)
        return res
      }
    }
    catch (error) {
      return Promise.reject(error)
    }
    finally {
      nextTick(() => {
        refreshing.value = false
        loading.value = false
      })
    }
  }

  const setPage = (_page: any) => {
    page = {
      ...page,
      ..._page,
    }
  }

  const reset = () => {
    listData.value = []
    data.value = []
    isEnd.value = false
    loading.value = false
    // @ts-ignore
    result.value = {}
    if (usePageSize) {
      page = {
        page: 1,
        size: params?.size ?? 20,
        limit: params?.size ?? 20,
      }
    }
    else {
      page = {
        page: 1,
      }
    }
  }

  if (_reactiveParams.length) {
    watch(_reactiveParams, () => {
      effect.value = true
      refresh().finally(() => {
        effect.value = false
      })
    })
  }

  onBeforeMount(() => {
    if (immediate) {
      execute()
    }
  })

  return {
    execute,
    loading,
    isEnd,
    effect,
    data,
    page,
    isEmpty,
    listData,
    refresh,
    setPage,
    restData,
    result,
    isReady,
    reset,
    refreshing,
  }
}
