/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-31 11:20:42
 * @Description: 事件bus
 */
import type { Events } from '~/types'
import mitt, { type Emitter } from 'mitt'

const emitter: Emitter<Events> = mitt<Events>()
export default defineNuxtPlugin(() => {
  return {
    provide: {
      Emitter: emitter,
    },
  }
})
