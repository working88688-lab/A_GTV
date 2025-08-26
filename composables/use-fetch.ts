/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-09-24 21:11:02
 * @Description: 自定义请求
 */

import type { FetchOption, Result } from '~/types'

export function useGvtFetch<T>(options: FetchOption) {
  return useFetchList<T>(options, true)
}
export function useMyFetch<T>({
  api: _api,
  fields,
  params,
  success,
  immediate,
  routeQueries,
  useShallowRef = false,
  axiosConfig,
}: FetchOption, isGvt = false) {
  const loading = ref(false) // 请求中
  const data = useShallowRef ? shallowRef<T>({} as unknown as T) : ref<T>({} as unknown as T) // 当前请求结果
  const result = useShallowRef ? ref<Result<T>>() : shallowRef<Result<T>>()
  const __ = useNuxtApp()
  const isError = ref(false)
  const http = isGvt ? __.$Api.createGvtApi : __.$Api.createApi
  const api
  = typeof _api === 'string'
    ? http({ url: _api, method: 'post', axiosConfig })
    : _api
  const execute = async (_params: any = {}) => {
    isError.value = false
    try {
      loading.value = true
      const combineParams = {
        ...params,
        ..._params,
      }
      if (routeQueries) {
        await _sleep()
        const route = useRoute()

        routeQueries.forEach((item) => {
          combineParams[item] = route.query[item]
        })
      }
      const res = await api<T>(combineParams)
      const _data = res.data
      // @ts-ignore
      data.value = Array.isArray(_data)
        ? [..._data]
        : {
            // @ts-ignore
            ...(fields ? _data[fields] : _data),
          }
      // @ts-ignore
      result.value = { ...res }
      success?.(result.value)
      return _data
      // @ts-ignore
    }
    catch (error) {
      isError.value = true
      return Promise.reject(error)
    }
    finally {
      loading.value = false
    }
  }
  onBeforeMount(() => {
    if (immediate) {
      execute()
    }
  })
  return {
    execute,
    loading,
    data,
    result,
    isError,
  }
}
