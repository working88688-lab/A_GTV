/**
 * desc: 请求拦截器
 * date: 2024.04.25
 */
import type { NuxtApp } from '#app'
import type { AxiosRequestConfig } from 'axios'

// 请求准备处理
export function reqConfig(config: AxiosRequestConfig, isGvt=false, { $CryptoData, $Oauth }: NuxtApp) {
  let data = config.data

  // 參數加密
  if (config.data) {
    data = {
      ...$Oauth.auth_data,
      ...config.data,
      system_token: useUserStore().token,
    }
    if(isGvt) {
      Object.keys(data).forEach(key => {
        if (key.startsWith('system_')) {
          const newKey = key.replace(/^system_/, '');
          data[newKey] = data[key];
          delete data[key];
        }
      });
      data.version = useAppConfig().api.gvtVersion,
      config.successCode = config.successCode ||1
    }
  }
  config.data = JSON.stringify(data)
  const isDebug = import.meta.env.VITE_MODE === 'debug'
  if (isDebug) {
    // @ts-ignore
    config.__dev__log__data__ = config.data
  }
  config.data = $CryptoData.Encrypt(config.data, isGvt)

  config.baseURL = `${config.baseURL || ''}`

  return config
}

// 请求错误处理
export function reqError(error: Error) {
  return Promise.reject(error)
}
