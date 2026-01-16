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
    const search = window.location.search.replace(/&amp;/g, '&');
    const params = new URLSearchParams(search);
    this.auth_data = {
      version: config.api.version,
      token: useUserStore().token,
      oauth_new_id: '',
      oauth_type: 'pwa',
      trace_id: params.get('trace_id') || '',
      aff_x_code: params.get('aff_code') || '',
      oauth_id: this.$LocalStorage.get(this._LOCAL_OAUTHID) || this.generate_id(),
      app_type: '',
      build: '',
      build_id: '',
    }
  }

  generate_id() {
    const id = generate()
    this.$LocalStorage.set(this._LOCAL_OAUTHID, id)

    return id
  }

  reset() {
    // 生成
    this.auth_data.oauth_id = this.generate_id()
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
