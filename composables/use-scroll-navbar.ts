import type { ShallowRef } from 'vue'

import { useEventListener, useThrottleFn } from '@vueuse/core'

export function useScrollNavBar(el: Readonly<ShallowRef<any>>, diff = 100) {
  const scrollTop = ref(0)

  const opacity_percent = computed(() => {
    return Math.min(1, scrollTop.value / diff)
  })
  const navStyle = computed(() => {
    return {
      'backgroundColor': `rgba(7,2,2, ${opacity_percent.value})`,
      '--van-nav-bar-title-text-color': `rgba(255,255,255, ${opacity_percent.value})`,
    }
  })

  function resetScroll() {
    el.value?.scrollTo(0)
    scrollTop.value = 0
  }
  onMounted(() => {
    useEventListener(
      el,
      'scroll',
      useThrottleFn(
        (e) => {
          scrollTop.value = e.target.scrollTop
        },
        100,
        true,
        true,
      ),
      {
        passive: true,
      },
    )
  })

  return {
    scrollTop,
    navStyle,
    resetScroll,
  }
}
