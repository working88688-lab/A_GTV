/**
 * desc: 动态页面
 * date: 2024.04.12
 */
import type { Ai, NudeItem, TabItem, CollectItem } from '~/types'

interface Cache_state {
  PREVIEW_AI_FACE: Ai
  AI_FACE: Ai
  REWARD: any
  CHAT_EDIT_ITEM: NudeItem
  NUDE_RESULT: { wxts: string, chat_contact: Array<{ name: string, val: string }> }
  COLLECT: CollectItem
}
type Cache_Keys = keyof Cache_state

const dynamicStore = defineStore('dynamic', {
  // 初始状态
  state: () => ({
    tab: {} as unknown as TabItem,
    cache: {} as unknown as Cache_state,
  }),

  // 提交状态
  actions: {
    setTab(newTab: TabItem) {
      this.tab = {
        ...newTab,
      }
    },
    update_cache<T extends Cache_Keys>(key: T, _cache: Cache_state[T]) {
      this.cache = {
        ...this.cache,
        [`${key}`]: {
          ..._cache,
        },
      }
    },
  },

  persist: {
    storage: sessionStorage,
    pick: ['tab', 'cache'],
  },
})

export default dynamicStore
