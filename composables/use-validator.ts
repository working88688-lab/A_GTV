/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-17 17:29:09
 * @Description: 表单验证hook; see: https://github.com/yiminghe/async-validator
 */

import type { Rules } from 'async-validator'
import Schema from 'async-validator'

interface ValidatorOption {
  useToastWhenError: boolean
}

export function useValidator(descriptor: Rules, config: ValidatorOption = {
  useToastWhenError: true, // 是否在验证字段不满足条件是 toast错误信息
}) {
  const validator = new Schema(descriptor)

  function validate(target: Record<string, unknown>) {
    return new Promise((resolve, reject) => {
      validator.validate(target, (errors, fields) => {
        if (errors) {
          const [error] = errors
          if (config.useToastWhenError) {
            const __ = useNuxtApp()
            __.$Toast(error.message)
          }
          reject(error)
        }
        else {
          resolve(true)
        }
      })
    })
  }

  return {
    validate,
  }
}
