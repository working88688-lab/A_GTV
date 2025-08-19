/**
 * desc: 请求拦截器
 * date: 2023.03.20
 */
import type { AxiosRequestConfig } from 'axios'

export function reqConfig(conf: AxiosRequestConfig) {
  // 加签处理
  // const timestamp = +new Date()
  // const formData = new FormData()
  // formData.append('video', conf.data.file)
  // formData.append('uuid', '9544f11ed4381ebcef5429b6f20e69c1')
  // formData.append('sign', md5(`${timestamp}${conf.signKey}`))
  // formData.append('timestamp', timestamp.toString())
  // conf.data = formData

  return conf
}

// 请求错误处理
export function reqError(error: Error) {
  return Promise.reject(error)
}
