/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-08-09 15:56:12
 * @Description: 图片上传
 */

import axios from 'axios'
import { reqConfig, reqError } from './requestInterceptors'
import { resConfig, resError } from './responseInterceptors'

const upload_image = axios.create({
  timeout: 50000,
  headers: {
    'Content-Type': 'multipart/form-data'
  }
})

// @ts-ignore
upload_image.interceptors.request.use(reqConfig, reqError)

// 响应拦截器
upload_image.interceptors.response.use(resConfig, resError)

export default upload_image
