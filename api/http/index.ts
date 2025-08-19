/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-08-09 16:01:56
 * @Description: axiox 请求
 */

import axios from 'axios'
import { reqConfig, reqError } from './requestInterceptors'
import { resConfig, resError } from './responseInterceptors'

export default defineNuxtPlugin(() => {
  const { baseURL, withCredentials, timeout, contentType } = useAppConfig().api

  const nuxtApp = useNuxtApp()

  // 创建axios实例
  const http = axios.create({
    baseURL,
    timeout,
    withCredentials,
    method: 'POST',
    headers: {
      'Content-Type': contentType
    }
  })
  // @ts-ignore
  http.interceptors.request.use(e => reqConfig(e, nuxtApp), reqError)
  // 响应拦截器
  // @ts-ignore
  http.interceptors.response.use(
    e => resConfig(e, nuxtApp),
    e => resError(e, nuxtApp)
  )

  return {
    provide: {
      Http: http
    }
  }
})
