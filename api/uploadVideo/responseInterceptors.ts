/**
 * desc: 响应拦截器
 * date: 2023.03.20
 */
import type { AxiosResponse } from 'axios'
// 响应结果处理
export function resConfig(response: AxiosResponse) {
  let { data, status } = response
  if (status === 200) {
    // 如果成功，则返回资源信息
    if (data.code === 1) {
      return Promise.resolve(data.msg)
    }

    // 如果失败，则返回错误原因
    return Promise.reject(data)
  }
  else {
    return Promise.reject(data)
  }
}

// 响应错误处理
export function resError(error: Error) {
  return Promise.reject(error)
}
