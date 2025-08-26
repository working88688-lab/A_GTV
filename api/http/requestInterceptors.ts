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
    }
    
    ['/tab', '/mvnew'].forEach(url => {
      // @ts-ignore
      if (config.url.indexOf(url) !== -1) {
        data.version = useAppConfig().api.gvtVersion
        data['channel'] = ''
        data['bundle_id'] = ''
        data['oauth_id'] = 'Rq2vJKnREPhwDOaV_1755664011689'
        delete data['app_type']
        delete data['build']
        // config.data = JSON.stringify({"oauth_type":"pwa","oauth_id":"Rq2vJKnREPhwDOaV_1755664011689","oauth_new_id":"","version":"3.0.0","token":"","channel":"","build_id":"","bundle_id":"","theme":""})

        // {"oauth_type":"pwa","oauth_id":"Rq2vJKnREPhwDOaV_1755664011689","oauth_new_id":"","version":"3.0.0","token":"","channel":"","build_id":"","bundle_id":"","theme":"","page":1,"tabId":-1}
        // vue 
        // {"oauth_type":"pwa","oauth_id":"uHCS0pc3B0qloLV5jHe_1755705020162","oauth_new_id":"","version":"3.0.0","token":null, "build_id":"", "page":1,"tabId":0,"app_type":"","build":""} 
      }
    })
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
