/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-09-24 15:10:19
 * @Description: 播放器全局设置
 */

const playerStore = defineStore('player', {
  // 初始状态
  state: () => ({
    autoplayMuted: true
  }),

  actions: {
    update_autoplay_muted(status: boolean) {
      this.autoplayMuted = status
    }
  },

  persist: {
    storage: localStorage,
    pick: ['autoplayMuted']
  }
})

export default playerStore
