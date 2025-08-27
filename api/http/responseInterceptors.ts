/**
 * desc: 响应拦截器
 * date: 2023.03.20
 */

import type { NuxtApp } from '#app'
import type { AxiosResponse } from 'axios'

// 响应结果处理
export function resConfig(res: AxiosResponse, isGtv=false, { $CryptoData, $Toast }: NuxtApp) {
  const { data, status, config } = res
  const { showError = true, showSuccess = false, throwError = true, successCode = 200 } = config
  if (status === 200 && data.data && data.errcode === 0) {
    const decryptData = $CryptoData.Decrypt(data.data, isGtv)
    if (import.meta.env.VITE_MODE === 'debug') {
      // @ts-ignore
      console.log(
        // @ts-ignore
        `%curl：[${config.url}]\n%cparams before crypto：${config.__dev__log__data__}\n`,
        'color: #1677ff; font-size: 14px;',
        'color: #000; font-size: 12px; ',
      )

      console.log(`%cresponse：[${config.url}]`, `color: ${successCode === decryptData.status ? '#07c160' : '#ee0a24'};font-size: 15px;`)
      console.log(decryptData)
    }
    // 正常处理
    if (successCode === decryptData.status) {
      if (showSuccess) {
        const msg = decryptData?.data?.msg ?? decryptData?.msg ?? decryptData?.data
        if (msg && typeof msg === 'string') {
          $Toast(msg)
        }
      }
      console.log(decryptData ,`---[${config.url}]---`)
      return Promise.resolve(decryptData)
    }

    if (showError) {
      $Toast(decryptData.msg)
    }
    return throwError ? Promise.reject(decryptData) : Promise.resolve(decryptData)
  }
  else {
    if (throwError) {
      return Promise.reject(data)
    }

    return data
  }
}

// // 响应错误处理
export function resError(error: any) {
  return Promise.reject(error)
}
