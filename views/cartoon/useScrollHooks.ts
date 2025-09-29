interface ReaderScrollOptions {
  container: Ref<any> // DOM 元素或组件实例
  onBottom?: () => void
}

export function useReaderScroll(options: ReaderScrollOptions) {
  const readMode = useReadModeStore()
  const isRunning = ref(false)
  let el: HTMLElement | null = null
  let frameId: number | null = null

  // 滚动状态
  let startScroll = 0
  let targetScroll = 0
  let startTime = 0
  let duration = 0

  // 判断是否到底
  const isAtBottom = (): boolean => {
    if (!el) return true
    return el.scrollTop + el.clientHeight >= el.scrollHeight - 1
  }

  // 开始滚动一屏
  const scrollOneScreen = () => {
    if (!el) return
    startScroll = el.scrollTop
    const screenHeight = el.clientHeight
    targetScroll = Math.min(startScroll + screenHeight, el.scrollHeight - el.clientHeight)
    duration = readMode.speed * 1000
    startTime = 0
    frameId = requestAnimationFrame(step)
  }

  // 动画帧
  const step = (timestamp: number) => {
    if (!el) return
    if (!startTime) startTime = timestamp

    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    el.scrollTop = startScroll + (targetScroll - startScroll) * progress

    if (progress < 1) {
      frameId = requestAnimationFrame(step)
    } else {
      nextTick(() => {
        if (isAtBottom()) {
          options.onBottom?.()
          stopAutoRead()
        } else if (isRunning.value) {
          // 滚动下一屏
          scrollOneScreen()
        }
      })
    }
  }
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const startAutoRead = async (reset?: boolean) => {
    if (reset) stopAutoRead()
    // 等待 1000ms 再开始
    await sleep(1000)
    if (!options.container.value || isRunning.value) return
    if (readMode.manualMode) return

    el =
      options.container.value instanceof HTMLElement
        ? options.container.value
        : options.container.value.wrapperRef

    if (!el) return

    if (reset) el.scrollTop = 0

    isRunning.value = true
    scrollOneScreen()
  }

  const stopAutoRead = () => {
    if (frameId) cancelAnimationFrame(frameId)
    frameId = null
    isRunning.value = false
  }

  const restartAutoRead = () => {
    stopAutoRead()
    startAutoRead()
  }

  // 监听手动/自动模式
  watch(
    () => readMode.manualMode,
    (val) => {
      if (val) stopAutoRead()
     // else startAutoRead()
    }
  )

  // 监听速度变化
  watch(
    () => readMode.speed,
    () => {
      if (isRunning.value) restartAutoRead()
    }
  )

  return { startAutoRead, stopAutoRead, restartAutoRead, isRunning }
}
