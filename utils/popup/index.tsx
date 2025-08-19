import Dialog from '@components/permissions/dx-buy-popup.vue'
import type { PayPopupOptions } from '~/types'
import { extend } from '@utils/helper'
import { mountComponent, usePopupState } from '../mount-component'

import type { ComponentPublicInstance } from 'vue'

// eslint-disable-next-line
export type ComponentInstance = ComponentPublicInstance<{}, any>

let instance: ComponentInstance

const DEFAULT_OPTIONS = {
  api: '',
  type: '',
  title: '',
  params: {},
  coins: 0,
  freeNum: 0,
  payType: 1,
  showSuccessAlert: true,
  submitText: '立即支付',
  successHandler: (res: any) => res.status === 200,
  successText: '购买成功'
} as const

let currentOptions = extend({}, DEFAULT_OPTIONS)

function initInstance() {
  const Wrapper = {
    setup() {
      const { state, toggle } = usePopupState()
      // @ts-ignore
      return () => <Dialog {...state} onUpdate:show={toggle} />
    }
  }

  ;({ instance } = mountComponent(Wrapper))
}

/**
 * Display a message prompt dialog with a default confirm button
 */
export function showPopup(options: PayPopupOptions) {
  // return new Promise((resolve, reject) => {
  if (!instance) {
    initInstance()
  }

  instance.open(extend({}, currentOptions, options))
  // })
}

/**
 * Close the currently displayed dialog
 */
export const closeDialog = () => {
  if (instance) {
    instance.toggle(false)
  }
}
