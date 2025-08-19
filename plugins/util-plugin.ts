/**
 * desc: 本地通用工具类
 * date: 2023.03.20
 */
import * as utils from '@utils'

export default defineNuxtPlugin(() => {
  // 绑定content上下文

  return {
    provide: {
      Utils: utils
    }
  }
})
