/**
 * desc: 请求拦截器
 * date: 2024.04.2
 */
import type { AxiosRequestConfig } from 'axios'

import CryptoJS from 'crypto-js'

function generateSign(timestamp: number, upload_img_key?: string) {
  const position = `ads${upload_img_key}`
  const newkey = `id=${timestamp}&position=${position}`
  const tmpsha256 = CryptoJS.SHA256(newkey).toString()
  return CryptoJS.MD5(tmpsha256).toString()
}

// 请求准备处理
export function reqConfig(config: AxiosRequestConfig) {
  // 加签处理 start
  const timestamp = Number.parseInt((new Date().getTime() / 1000).toString())
  const formdata = new FormData()
  formdata.append('id', timestamp.toString())
  formdata.append('cover', config.data.file)
  formdata.append('position', 'head')
  formdata.append('sign', generateSign(timestamp, config.signKey))
  config.data = formdata
  // 加签处理 end
  return config
}

// 请求错误处理
export function reqError(error: Error) {
  return Promise.reject(error)
}
