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

      console.log(data, 989);
      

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

  getUploadUrl() {
    const __ = useNuxtApp()

    const api = __.$Api.createApi({
      url: 'api/produce/r2upload_info',
    })

    return api({}).then(res => res.data)
  }
}

export default defineNuxtPlugin(async () => {
  // 初始参数

  const nuxtApp = useNuxtApp()

  const g = new Global(nuxtApp)

  try {
    await g.init()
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
