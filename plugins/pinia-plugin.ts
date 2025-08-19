import type { GlobalObject as _GlobalObject, AppStore } from '~/types'

import Store from '@store'

/**
 * desc: 全局数据状态配置
 * date: 2023.04.24
 */
export default defineNuxtPlugin(() => {
  return {
    provide: {
      // 初始状态
      Store: Store() as AppStore,
      // 全局变量
      GlobalObject: {
        // 资源临时缓存器
        _CACHE_IMAGES_MAPS: {},
        // 图片预览分组
        _IMAGE_PREVIEW_GROUPS: new Map(),
        // 图片解密调度
        _IMAGE_DECRY_SCHEDULER: {},
        _BASE_URL: '',
      } as _GlobalObject,
    },
  }
})
