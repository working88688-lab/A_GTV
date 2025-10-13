import type { OmitUnion, ResourceType } from '~/types'

import { PERMISSION_MAP } from '@utils/constants/constans'

interface PermissionConfig {
  resource_type?: OmitUnion<ResourceType, 'picture' | 'contents'>
  pay_type: number
  is_vip: boolean
  is_pay: 0 | 1
  coins: number
}

export function get_permission({ resource_type, pay_type, is_vip, is_pay, coins }: PermissionConfig) {
  console.log('pay_type: ', pay_type)
  console.log('is_pay: ', is_pay)
  if (is_pay === 1) {
    return {
      tips: '',
      type: pay_type,
      showMask: false,
    }
  }

  // VIP免费
  if (pay_type === 1) {
    return {
      tips: resource_type && `开通VIP解锁完整${PERMISSION_MAP[resource_type]}`,
      showMask: true,
      type: pay_type,
    }
  }

  if (pay_type === 2) {
    return {
      type: pay_type,
      tips: `支付${coins}金币解锁完整帖子`,
      showMask: true,
    }
  }

  return {
    tips: '',
    type: pay_type,
    showMask: true,
  }
}

const PAY_TYPES = {
  0: '',
  1: '金币',
  2: 'VIP',
}
export function get_pay_type(type: keyof typeof PAY_TYPES) {
  return PAY_TYPES[type]
}
