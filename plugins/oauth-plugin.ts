/**
 * desc: 设备标识类
 * date: 2024.04.29
 *
 * 主要方法:
 * data():    获取标识
 * reset():   重置标识
 * isExist(): 存在标识
 */
function generate() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let id = ''
  const date = +new Date()
  for (let i = 0; i < 19; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `${id}_${date}`
}
class Oauth {
  static _LOCAL_OAUTHID = '___USER__OAUTHID'
  public _LOCAL_OAUTHID: string
  private $LocalStorage: any
  public auth_data: Record<string, any>
  // 初始化
  constructor({ $LocalStorage }: any) {
    const config = useAppConfig()
    this._LOCAL_OAUTHID = config.tokenKey || Oauth._LOCAL_OAUTHID
    this.$LocalStorage = $LocalStorage
    this.auth_data = {
      system_version: config.api.version,
      system_token: useUserStore().token,
      system_oauth_new_id: '',
      system_oauth_type: 'pwa',
      system_oauth_id: this.$LocalStorage.get(this._LOCAL_OAUTHID) || this.generate_id(),
      system_app_type: '',
      system_build: '',
      system_build_id: '',
    }
  }

  generate_id() {
    const id = generate()
    this.$LocalStorage.set(this._LOCAL_OAUTHID, id)

    return id
  }

  reset() {
    // 生成
    this.auth_data.system_oauth_id = this.generate_id()
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const oauth = new Oauth(nuxtApp)

  return {
    provide: {
      Oauth: oauth,
    },
  }
})
