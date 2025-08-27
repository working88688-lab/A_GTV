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
  const { baseURL, gtvBaseURL, withCredentials, timeout, contentType } = useAppConfig().api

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
  //创建gttHttp
  const gtvHttp = axios.create({
    baseURL: gtvBaseURL,
    timeout,
    withCredentials,
    method: 'POST',
    headers: {
      'Content-Type': contentType
    }
  })
  // @ts-ignore
  gtvHttp.interceptors.request.use(e => reqConfig(e, true, nuxtApp), reqError)
  // 响应拦截器
  // @ts-ignore
  gtvHttp.interceptors.response.use(
    e => resConfig(e, true, nuxtApp),
    e => resError(e)
  )
  return {
    provide: {
      Http: http,
      GTVHttp: gtvHttp
    }
  }
})
