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
  const { baseURL, gvtBaseURL, withCredentials, timeout, contentType } = useAppConfig().api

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
  http.interceptors.request.use(e => reqConfig(e, false, nuxtApp), reqError)
  // 响应拦截器
  // @ts-ignore
  http.interceptors.response.use(
    e => resConfig(e,false, nuxtApp),
    e => resError(e)
  )
  //创建gvtHttp
  const gvtHttp = axios.create({
    baseURL: gvtBaseURL,
    timeout,
    withCredentials,
    method: 'POST',
    headers: {
      'Content-Type': contentType
    }
  })
  // @ts-ignore
  gvtHttp.interceptors.request.use(e => reqConfig(e, true, nuxtApp), reqError)
  // 响应拦截器
  // @ts-ignore
  gvtHttp.interceptors.response.use(
    e => resConfig(e, true, nuxtApp),
    e => resError(e)
  )
  return {
    provide: {
      Http: http,
      GVTHttp: gvtHttp
    }
  }
})
