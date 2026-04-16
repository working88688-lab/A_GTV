class Global {
  private _config?: any
  public app: any
  // 初始化
  constructor(app: any) {
    this._config = null
    this.app = app
  }

  async init() {
    // await this.check_online()
    return this._getConfig()
  }

  async check_online() {
    const app = useAppConfig()
    const lines = app.api.lines
    const ping = () => {
      return new Promise((resolve) => {
        let nums = 0
        for (let i = 0; i < lines.length; i++) {
          const base_url = lines[i]
          this.app
            .$Http({
              url: base_url,
              method: 'post',
              params: {
                ping: '-test-version',
              },
              data: {
                mod: 'system',
                code: 'index',
              },
              throwError: false,
            })
            .then(() => {
              resolve(base_url)
            })
            .finally(() => {
              nums++
              if (nums === lines.length) {
                resolve(lines[0])
              }
            })
        }
      })
    }
    const baseURL = await ping()
    this.app.$GlobalObject._BASE_URL = baseURL
  }

  async _getConfig() {
    try {
      const data = await this.app.$Store.global.synch()
      this._config = data
      return data
    }
    catch (error) {
      console.error('@获取配置失败', error)
    }
  }

  getConfig() {
    return new Promise((resolve, reject) => {
      if (this._config) {
        resolve(this._config)
      }
      else {
        this._getConfig().then(resolve).catch(reject)
      }
    })
  }
}

export default defineNuxtPlugin(async () => {
  // 初始参数

  const nuxtApp = useNuxtApp()

  const g = new Global(nuxtApp)

  try {
    await g.init()
    const globalStore = useGlobalStore()
    const userStore = useUserStore()
    function createSign(data = [], keyString: string, ivString: string, signKey: string) {
      return nuxtApp.$CryptoData.encryptReportParamsBrowser(data, { keyString, ivString, signKey })
    }
    nuxtApp.$Tracker.init({
      channel: userStore.u.build_id,
      appId: globalStore.config?.bury_point.click_app_id,
      uid: userStore.u.uid,
      deviceId: nuxtApp.$Oauth.auth_data.system_oauth_id,
      bury_point: toRaw(globalStore.config?.bury_point),
      createSign
    })

    // WebSDK 初始化：拉取 encryptedConfig 后初始化 SDK
    try {
      const { data: webSdkData } = await nuxtApp.$Api.webSdkConfig()
      nuxtApp.$WebSDK.init({
        appId: globalStore.config?.bury_point?.click_app_id ?? '',
        uid: String(userStore.u.uuid ?? ''),
        channel: userStore.u.build_id ?? '',
        encryptedConfig: webSdkData ?? '',
      })
    }
    catch (e) {
      console.error('@WebSDK初始化失败', e)
    }
  }
  catch (error) {
    console.log('error: ', error)
  }

  return {
    provide: {
      G: g,
    },
  }
})
