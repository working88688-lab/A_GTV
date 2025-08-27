/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-08-09 15:48:11
 * @Description: 接口构建类
 */
import type { ApiLike, PromisifyApi, RequestConfig, RequestItem, UnionAxiosRequestConfig } from '~/types'
import Api from './apis/index'
import UploadImage from './uploadImage/index'
import UploadVideo from './uploadVideo/index'

type IApiMap = typeof Api

type IApi = PromisifyApi<IApiMap> & {
  createApi: (args: UnionAxiosRequestConfig) => ApiLike,
  createGtvApi: (args: UnionAxiosRequestConfig) => ApiLike
}

// api不应该全局注册，而是按需加载，添加动态生成api也是无奈之举
const API_INSTANCE_CACHE = new Map()
//toFixme 临时让两边的接口都存在，暂时加一套兼容逻辑，后续去除。相关的都去除
// __.$Api.createGtvApi({
//   url: 'api/system/adsclick',
//   axiosConfig: {
//     showError: false,
//     throwError: false,
//   },
// })
const API_INSTANCE_CACHE_GVT = new Map()
class HttpApi {
  public api: IApi
  private app: any
  // 初始化
  constructor(apisConfig: IApiMap, app: any) {
    this.app = app

    // 构建API
    this.api = this.crateApis(apisConfig) as unknown as IApi

    // 动态路径api
    this.api.createApi = this.createDynamicApi.bind(this)
    this.api.createGtvApi = this.createGtvDynamicApi.bind(this)
  }
  //方便调试看模板数据临时使用
  createGtvDynamicApi(config: UnionAxiosRequestConfig) {
    const { method = 'post', url = '', data = {}, axiosConfig = {} } = config

    const cache = API_INSTANCE_CACHE_GVT.get(url)

    if (cache) {
      return cache
    }

    let instance
    // 接口创建
    switch (method.toLocaleUpperCase()) {
      case 'GET':
        instance = this.createGet(url, data, axiosConfig, true)
        break
      case 'POST':
        instance = this.createPost(url, data, axiosConfig, true)
        break
      case 'FETCH':
        instance = this.createFetchPost(url, data, axiosConfig, true)
        break
      case 'UPLOADIMAGE':
        instance = this.createUploadImage(url)
        break
      case 'UPLOADVIDEO':
        instance = this.createUploadVideo()
        break
      default:
        console.warn('指定的接口请求类型不存在, 请注意检查!')
        break
    }

    API_INSTANCE_CACHE_GVT.set(url, instance?.bind(this))

    return instance
  }
  // 构建动态url api
  createDynamicApi(config: UnionAxiosRequestConfig) {
    const { method = 'post', url = '', data = {}, axiosConfig = {} } = config

    const cache = API_INSTANCE_CACHE.get(url)

    if (cache) {
      return cache
    }

    let instance
    // 接口创建
    switch (method.toLocaleUpperCase()) {
      case 'GET':
        instance = this.createGet(url, data, axiosConfig)
        break
      case 'POST':
        instance = this.createPost(url, data, axiosConfig)
        break
      case 'FETCH':
        instance = this.createFetchPost(url, data, axiosConfig)
        break
      case 'UPLOADIMAGE':
        instance = this.createUploadImage(url)
        break
      case 'UPLOADVIDEO':
        instance = this.createUploadVideo()
        break
      default:
        console.warn('指定的接口请求类型不存在, 请注意检查!')
        break
    }

    API_INSTANCE_CACHE.set(url, instance?.bind(this))

    return instance
  }

  // 构建API
  crateApis(apisConfig: RequestItem | RequestConfig, isGtv = false) {
    const methods: any = {}
    // 初始接口
    Object.keys(apisConfig).forEach((key) => {
      // @ts-ignore
      const func = apisConfig[key]
      // 递归模块
      if (!(func.method && func.url)) {
        console.log(key.includes('gtv'))
        return (methods[key] = this.crateApis(func, key.includes('gtv')))
      }
      const { url, mapping, method, ...restConfig } = func
      // 接口创建
      switch (method.toLocaleUpperCase()) {
        case 'GET':
          methods[key] = this.createGet(url, mapping, restConfig,isGtv)
          break
        case 'POST':
          methods[key] = this.createPost(url, mapping, restConfig, isGtv)
          break
        case 'FETCH':
          methods[key] = this.createFetchPost(url, mapping, restConfig, isGtv)
          break
        case 'UPLOADIMAGE':
          methods[key] = this.createUploadImage(url)
          break
        case 'UPLOADVIDEO':
          methods[key] = this.createUploadVideo()
          break

        default:
          console.warn('指定的接口请求类型不存在, 请注意检查!')
          break
      }
    })

    return methods
  }

  // get请求, 新增是否接口出错默认弹出接口报错信息
  createGet(url: string, params = {}, config = {}, isGtv=false) {
    return (
      _args = {
        _config: {},
      },
    ) => {
      const { _config = {}, ...args } = _args
      const http = isGtv ? this.app.$GTVHttp : this.app.$Http
      return http({
        method: 'GET',
        url,
        ...{ data: params, ...args },
        ...config,
        ..._config,
      })
    }
  }

  // post请求
  createPost(url: string, params = {}, config = {},isGtv=false) {
    return async (
      _args = {
        _config: {},
      },
    ) => {
      const { _config = {}, ...args } = _args
      const http = isGtv ? this.app.$GTVHttp : this.app.$Http
      return await http({
        method: 'POST',
        url,
        data: {
          ...params,
          ...args,
        },
        ...config,
        ..._config,
      })
    }
  }

  // 直接请求, 新增是否接口出错默认弹出接口报错信息
  createFetchPost(url: string, params = {}, config = {},isGtv=false) {
    return async (path = '', args = {}) => {
      const http = isGtv ? this.app.$GTVHttp : this.app.$Http
      return await http({
        method: 'POST',
        url: `${path}`,
        data: {
          ...params,
          ...args,
        },
        ...config,
      })
    }
  }

  // upload请求(小文件、图片资源)
  createUploadImage(url: string) {
    return async ({
      file,
      onUploadProgress,
    }: {
      file: File
      onUploadProgress: UnionAxiosRequestConfig['onUploadProgress']
      useCompress: boolean
    }) => {
      try {
        return this.app.$G.getConfig().then(({ config }: any) => {
          return UploadImage({
            baseURL: `${config.img_upload_url}`,
            method: 'POST',
            onUploadProgress,
            data: { file, signKey: config.upload_img_key },
          })
        })
      }
      catch (error) {
        this.app.$Toast(error)
        return Promise.reject(error)
      }
    }
  }

  // upload请求(大文件、视频切片)
  createUploadVideo() {
    return (file: File, onUploadProgress: UnionAxiosRequestConfig['onUploadProgress']) => {
      return UploadVideo(file, {
        onUploadProgress,
      })
    }
  }
}

const _Http = createSingletonProxy(HttpApi)
export default defineNuxtPlugin((nuxtApp) => {
  const api = new _Http(Api, nuxtApp).api

  return {
    provide: {
      Api: api,
    },
  }
})
