/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-08-14 13:58:57
 * @Description: 把tab组件的状态跟url关联，防止刷新页面后丢失当选的tab
 */
interface IConfig {
  defaultActive?: number
  name?: string
  effect?: (...args: any[]) => void
}

export function useUrlTab(config?: IConfig) {
  const { defaultActive = 0, name = '_index', effect } = config || {}
  const __ = useNuxtApp()
  const activeTab = ref<number>(defaultActive)
  const route = useRoute()
  const duration = ref(0)

  const initTab = () => {
    nextTick(() => {
      const defaultIndex = route.query[name] as unknown as string
      if (defaultIndex) {
        activeTab.value = Number(defaultIndex)
        __.$Replace({
          path: route.path,
          query: {
            ...route.query,
            [name]: defaultIndex,
          },
        })

        nextTick(() => {
          effect?.()
        })
      }
    })
  }
  watch(
    () => activeTab.value,
    (newActiveTab) => {
      __.$Replace({
        path: route.path,
        query: {
          ...route.query,
          [name]: newActiveTab,
        },
      })

      nextTick(() => {
        effect?.()
      })
    },
    {
      immediate: true,
    },
  )

  onBeforeMount(() => {
    initTab()
  })

  onActivated(() => {
    initTab()
  })

  return {
    duration,
    activeTab,
  }
}
