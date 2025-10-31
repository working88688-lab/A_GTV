/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-09-24 19:43:01
 * @Description: 设置默认tab
 */
import type { TabItem } from '~/types'

interface IConfig {
  key?: keyof TabItem
  defaultActive?: number
}

export function useActiveTab(config?: IConfig) {
  const { key = 'isDefault', defaultActive = -1 } = config || {}
  const activeTab = ref(defaultActive)
  const duration = ref(0)
  const animated = ref(false)
  const swipeable = ref(false)

  const updateDuration = (_duration = 0.3) => {
    nextTick(() => {
      duration.value = _duration
    })
  }

  const updateActiveTab = (tabs: TabItem[]) => {
    const _index = tabs.findIndex(tab => tab[key])
    activeTab.value = _index < 0 ? 0 : _index

    updateDuration()
    updateAnimated()
  }

  const updateAnimated = () => {
    nextTick(() => {
      animated.value = true
      swipeable.value = true
    })
  }

  return {
    activeTab,
    duration,
    animated,
    swipeable,
    updateDuration,
    updateActiveTab,
    updateAnimated,
  }
}
