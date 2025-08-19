import type { MaybeComputedElementRef } from '@types'

export function useElementBounding(target: MaybeComputedElementRef) {
  const height = shallowRef(0)
  const bottom = shallowRef(0)
  const left = shallowRef(0)
  const right = shallowRef(0)
  const top = shallowRef(0)
  const width = shallowRef(0)
  const x = shallowRef(0)
  const y = shallowRef(0)

  function recalculate() {
    const el = unrefElement(target)
    if (el) {
      const rect = el.getBoundingClientRect()

      height.value = rect.height
      bottom.value = rect.bottom
      left.value = rect.left
      right.value = rect.right
      top.value = rect.top
      width.value = rect.width
      x.value = rect.x
      y.value = rect.y
    }
  }

  onMounted(() => {
    nextTick(recalculate)
  })

  return {
    width,
    height,
    bottom,
    left,
    right,
    top,
    x,
    y,
  }
}
