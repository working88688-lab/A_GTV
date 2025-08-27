/**
 * desc: 请求拦截器
 * date: 2024.04.25
 */
import type { NuxtApp } from '#app'
import type { AxiosRequestConfig } from 'axios'

// 请求准备处理
export function reqConfig(config: AxiosRequestConfig, isGtv=false, { $CryptoData, $Oauth }: NuxtApp) {
  let data = config.data

  // 參數加密
  if (config.data) {
    data = {
      ...$Oauth.auth_data,
      ...config.data,
      system_token: useUserStore().token,
    }
    if(isGtv) {
      Object.keys(data).forEach(key => {
        if (key.startsWith('system_')) {
          const newKey = key.replace(/^system_/, '');
          data[newKey] = data[key];
          delete data[key];
        }
      });
      data.version = useAppConfig().api.gtvVersion,
      config.successCode = config.successCode ||1
    }
  }
  config.data = JSON.stringify(data)
  const isDebug = import.meta.env.VITE_MODE === 'debug'
  if (isDebug || import.meta.env.DEV) {
    // @ts-ignore
    config.__dev__log__data__ = config.data
  }
  config.data = $CryptoData.Encrypt(config.data, isGtv)

  config.baseURL = `${config.baseURL || ''}`

  return config
}

// 请求错误处理
export function reqError(error: Error) {
  return Promise.reject(error)
}
