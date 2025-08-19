/**
 * desc: 通用组件配置
 * date: 2023.03.20
 */

import type { DialogOptions, ToastOptions } from 'vant'
import '@vant/touch-emulator'
// import numeral from 'numeral'
// import en from 'vant/es/locale/lang/en-US'
// import zh from 'vant/es/locale/lang/zh-CN'

export default defineNuxtPlugin((app) => {
  // 参数变量

  return {
    provide: {
      MessageClose: () => closeToast(),
      Alert: (options: DialogOptions | string) => {
        if (typeof options === 'object') {
          return showDialog({
            title: '温馨提示',
            theme: 'round-button',
            message: ' ',
            closeOnClickOverlay: true,
            ...options,
          })
        }
        return showDialog({
          title: '温馨提示',
          theme: 'round-button',
          message: options || ' ',
          closeOnClickOverlay: true,
        })
      },
      Confirm: (options: DialogOptions) => {
        return showConfirmDialog({
          // 默认
          theme: 'round-button',
          closeOnClickOverlay: true,
          message: ' ',
          // 自定义
          ...options,
        })
      },
      Toast: (options?: ToastOptions | string) => {
        const _options
          = typeof options === 'string'
            ? {
                message: options,
                transition: 'van-dialog-bounce',
              }
            : {
                ...options,
                transition: 'van-dialog-bounce',
              }

        showToast(_options)
      },
      // Numeral: options => numeral(options),
      // vantLang: () => ({
      //   zh,
      //   en
      // })
    },
  }
})
