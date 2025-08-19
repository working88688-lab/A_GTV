/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-11-12 13:46:09
 * @Description: 滚动条返回到跳转之前的高度，keep-alive下可用
 */
export const usePosition = (scrollerRef: Ref<HTMLElement | undefined>) => {
  const scrollTop = ref(0)

  onActivated(async () => {
    await nextTick()

    if (scrollerRef?.value) {
      scrollerRef.value.scrollTop = scrollTop.value
    }
  })

  onBeforeRouteLeave(() => {
    if (scrollerRef?.value) {
      scrollTop.value = scrollerRef.value.scrollTop
    }
  })

  return {
    scrollTop
  }
}
