/**
 * desc: 基础数据管理
 * date: 2024.03.28
 */
import type { GlobalState, SortTab } from '~/types'

const globalStore = defineStore('global', {
  // 初始状态
  state: (): GlobalState => ({
    // 全局配置
    config: {} as GlobalState['config'],
    affCode: '', // 渠道参数
    hasShowHomeNotice: false, // 是否已经展示首页弹框
    navbarTitle: '', // 全局导航栏标题，优先显示这个，没有就展示页面路由自带的标题
    rootFontSize: 37.5,
    labelList: [
      { id: 1, title: '正在看' },
      { id: 2, title: '最热' },
      { id: 3, title: '推荐' },
      { id: 4, title: '最新' },
      { id: 5, title: '畅销' },
      { id: 6, title: '随机' },
    ],
    homeConfig: {} as GlobalState['homeConfig'],
  }),

  getters: {
    cartoon_sort_tab(): SortTab[]{
      console.log(this.config, '-------config')
      return this.homeConfig.cartoon_tab?.map(item => ({name: item.sort, title: item.name}))
    },
    porn_sort_tab(): SortTab[] {
      return this.config.porn_sort_tab?.map(item => ({ name: item.sort, title: item.name }))
    },
    com_sort_tab(): SortTab[] {
      return this.config.com_sort_tab?.map(item => ({ name: item.sort, title: item.name }))
    },
    picture_sort_tab(): SortTab[] {
      return this.config.picture_sort_tab?.map(item => ({ name: item.sort, title: item.name }))
    },
    post_sort_tab(): SortTab[] {
      return this.config.post_sort_tab?.map(item => ({ name: item.sort, title: item.name }))
    },
    aw_sort_tab(): SortTab[] {
      return this.config.aw_sort_tab?.map(item => ({ name: item.sort, title: item.name }))
    },
    vlog_nav(): SortTab[] {
      return this.config.vlog_nav?.map(item => ({ name: item.value, title: item.name, default: item.default }))
    },

    vlog_nav_find_tag(): SortTab[] {
      return this.config.vlog_nav_find_tag?.map(item => ({ name: item.value, title: item.name }))
    },
  },
  // 提交状态
  actions: {
    setNavbarTitle(title?: string) {
      this.navbarTitle = title
    },
    // 更新首页弹框状态
    updateHomeNoticeStatus() {
      this.hasShowHomeNotice = true
    },
    // 设置渠道参数
    setAffCode(affCode: string) {
      this.affCode = affCode
    },
    // set globalConfig value by key
    setConfigByKey<T extends keyof GlobalState['config']>(key: T, value: GlobalState['config'][T]) {
      this.config[key] = value
    },
    // set globalConfig value by keys
    setConfigByKeys<T extends keyof GlobalState['config']>(config: Partial<GlobalState['config']>) {
      Object.keys(config).forEach((key) => {
        // @ts-ignore
        this.config[key as unknown as T] = config[key as unknown as T]
      })
    },

    setFontSize(size: number) {
      this.rootFontSize = size
    },
    async synch() {
      const parallel = !!window.localStorage.getItem('user')
      try {
        const __ = useNuxtApp()

        if (parallel) {
          const [{ data }, user, { data: homeData }] = await Promise.all([__.$Api.globalConfig(), __.$Store.user.info(), __.$Api.gtvConfig.getConfig()])
          this.setConfigByKeys(data)
          this.homeConfig = homeData
          return data
        }
        else {
          const { data } = await __.$Api.globalConfig()
          await __.$Store.user.info()
          this.setConfigByKeys(data)

          const { data: homeData } = await __.$Api.gtvConfig.getConfig()
          this.homeConfig = homeData

          return data
        }
      }
      catch (error) {}
    },

  },
})

export default globalStore
