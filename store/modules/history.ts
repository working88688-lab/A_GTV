/**
 * desc: 路由历史管理
 * date: 2023.04.25
 */
import type { RouteRecordNameGeneric } from 'vue-router'

const historyStore = defineStore('history', {
  // 初始状态
  state: () => ({
    keepalive: new Set(),
    history_stacks: [] as string[]
  }),

  // 派生状态
  getters: {},

  // 提交状态
  actions: {
    addKeepaLive(route_name: RouteRecordNameGeneric) {
      if (route_name) {
        this.keepalive.add(route_name)
      }
    },
    update_history_stack(stack: string) {
      if (this.history_stacks.length >= 2) {
        const [last_stack, prev_stack, ...stacks] = this.history_stacks
        // 返回
        if (prev_stack && prev_stack === stack) {
          this.history_stacks = [prev_stack, ...stacks]
        } else {
          this.history_stacks.unshift(stack)
        }
      } else {
        const [last_stack, ...stacks] = this.history_stacks

        if (last_stack) {
          if (last_stack && last_stack !== stack) {
            this.history_stacks.unshift(stack)
          }
        } else {
          this.history_stacks.unshift(stack)
        }
      }
      console.log(' this.history_stacks: ', toRaw(this.history_stacks))
    }
  },

  persist: {
    storage: sessionStorage,
    pick: ['history_stacks']
  }
})

export default historyStore
