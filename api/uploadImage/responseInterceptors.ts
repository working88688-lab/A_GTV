/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-16 17:09:51
 * @Description: 图片上传返回拦截器
 */
import type { AxiosResponse } from 'axios'

// 响应结果处理
export function resConfig(res: AxiosResponse) {
  let {
    data,
    status,
    config: { imgDomain }
  } = res
  if (status === 200) {
    let { code, msg } = data

    // 是否返回全地址域名
    if (imgDomain) {
      msg = `${imgDomain}/${msg}`
    }

    // 如果成功，则返回资源路径
    if (1 == code) {
      return Promise.resolve(msg)
    }

    // 如果失败，则返回错误原因
    return Promise.reject(data)
  } else {
    return Promise.reject(data)
  }
}

// 响应错误处理
export function resError(error: Error) {
  return Promise.reject(error)
}
