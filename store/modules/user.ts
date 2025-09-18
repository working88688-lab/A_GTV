import type { LoginData, MyInfo, UserInfo, VideoGroup } from '~/types'

interface LoginInfn {
  data: LoginData
}

const userStore = defineStore('user', {
  // 初始状态
  state: () => ({
    // 登录状态
    isLogin: false,

    // 用户Token
    token: null,

    // 用户信息
    u: {
      aff_code: '', // 用户aff/我的邀请码
      auth_level: 0, // 认证身份
      auth_status: 0, // 用户状态{1,待审核,2:未通过,3:禁用,4:正常}
      avatar_url: '', // 用户头像
      can_watch: 3, // 剩余观看次数
      coins: 0, // 汤币
      coins_total: 0, // 汤币总数
      consumption: 0,
      fans_count: 0, // 粉丝数
      followed_count: 0, // 关注数
      invite_by_code: '', // 被邀请人code
      is_attention: 0,
      is_recommend: 0,
      is_reg: 0, // 用来判定是否登录/注册{0: 未登录, 1: 已登录}
      vip: false, // 是否会员
      level: 0, // 会员等级
      likes_count: 0, // 自己获取的点赞数量
      live_count: 0,
      token: '', // 用户token
      total_tui_coins: '0.00',
      tui_coins: '0.00',
      uuid: '',
      username: '',
      phone: '',
      aff_url_copy: '',
    } as unknown as MyInfo,

    videoGroups: [] as unknown as VideoGroup[],
  }),

  // 提交状态
  actions: {
    // 前端更新用户信息
    updateUserInfo(userInfo: UserInfo) {
      Object.keys(userInfo).forEach((key) => {
        // @ts-ignore
        this.u[key] = userInfo[key]
      })
    },
    // 获取用户信息
    info(): Promise<MyInfo> {
      const __ = useNuxtApp()
      return new Promise(async (resolve, reject) => {
        // todo 临时放这里，还需要处理配置项的使用
        await __.$Api.gtvConfig.getConfig()
        __.$Api.gtvUser.info()
          .then(({ data }) => {
            const globalStore = useGlobalStore()
            Reflect.deleteProperty(this.u, 'vip_level')
            this.u = {
              ...this.u,
              ...data,
            }

            globalStore.setConfigByKeys({
              uid: data.uid,
              share_url: data.share_url,
              isBindMobile: data.phone,
            })
            resolve(data)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },

    // 用户登录
    login(info: LoginInfn) {
      const { data } = info
      const __ = useNuxtApp()
      return new Promise((resolve, reject) => {
        __.$Api.gtvUser.login(data)

          // 1. 设置TOKEN
          .then(({ data: { token, uuid } }) => {
            if (token) {
              __.$Store.$reset()
              this.token = token
              this.u.uuid = uuid
              this.isLogin = true
            }
            else {
              reject({ msg: '@用户登录失败' })
            }
          })

          // 2. 获取信息
          .then(() => {
            return useGlobalStore().synch()
          })

          // 3. 设置信息
          .then(() => {
            resolve(this.u)
          })

          .catch((err) => {
            console.log('err: ', err)
            reject(err)
          })
      })
    },

    // 用户注册
    register({ data }: LoginInfn) {
      const __ = useNuxtApp()
      return new Promise((resolve, reject) => {
        __.$Api.gtvUser.register(data)

          // 1. 设置TOKEN
          .then(({ data: { token } }) => {
            __.$Store.$reset()
            this.token = token
            this.isLogin = true
          })

          // 2. 获取信息
          .then(() => useGlobalStore().synch())

          .then(resolve)

          .catch((err) => {
            reject(err)
          })
      })
    },

    // 用户修改
    update({ data }: LoginInfn) {
      const __ = useNuxtApp()
      return new Promise((resolve, reject) => {
        __.$Api.User.updateInfo(data)

          // 2. 获取信息
          .then(() => __.$Api.User.info())

          // 3. 设置信息
          .then(({ data }) => {
            this.u = { ...this.u, ...data }
            resolve(data)
          })

          .catch((err) => {
            reject(err)
          })
      })
    },

    // 用户退出
    logout(redirect?: string) {
      // isAgain 是否是重新登录

      const __ = useNuxtApp()
      const globalStore = useGlobalStore()
      return new Promise((resolve) => {
        __.$Oauth.reset()
        __.$Store.$reset()
        localStorage.removeItem('user')
        globalStore.synch().then(() => {
          __.$Replace(redirect || '/home')
        })

        if (!this.u) {
          resolve(true)
        }
      })
    },

    async getVideoGroups() {
      try {
        const __ = useNuxtApp()
        const list_like_group = __.$Api.createApi({
          url: 'api/mvdetail/list_like_group',
        })
        const res = await list_like_group({}) as any
        this.videoGroups = [...(res.data ?? [])]
      }
      catch (error) {
        console.log('error: ', error)
      }
    },
  },
  persist: {
    storage: localStorage,
    pick: ['isLogin', 'u', 'token'],
  },
})

export default userStore
