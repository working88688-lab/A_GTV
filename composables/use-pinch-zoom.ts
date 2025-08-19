export function usePinchZoom(key: string) {
  const current_scale = ref(1)
  const scale_ref = useTemplateRef<HTMLElement>(key)
  const scale_style = ref()
  let last_scale = 1

  const scale = computed(() => {
    return Math.max(current_scale.value * last_scale, 0.7).toFixed(2)
  })
  const update_style = (origin: any) => {
    scale_style.value = `transform: translate(${origin.translateX}px, ${origin.translateY}px) scale(${scale.value})`
  }

  const handleTouchStart = (event: TouchEvent) => {
    if (event.touches.length === 2) {
      event.preventDefault()
      const [touch1, touch2] = Array.from(event.touches)
      const initialDistance = Math.hypot(touch2.clientX - touch1.clientX, touch2.clientY - touch1.clientY)
      const origin = getCurrentTransform(scale_ref.value!)
      const handleTouchMove = (moveEvent: TouchEvent) => {
        event.preventDefault()
        moveEvent.stopPropagation()
        if (moveEvent.touches.length === 2) {
          const [newTouch1, newTouch2] = Array.from(moveEvent.touches)
          const newDistance = Math.hypot(newTouch2.clientX - newTouch1.clientX, newTouch2.clientY - newTouch1.clientY)
          current_scale.value = newDistance / initialDistance

          update_style(origin)
        }
      }

      const handleTouchEnd = () => {
        last_scale = Number(scale.value)
        current_scale.value = 1
        scale_ref.value!.removeEventListener('touchmove', handleTouchMove)
        window.removeEventListener('touchend', handleTouchEnd)
      }

      scale_ref.value!.addEventListener('touchmove', handleTouchMove)
      window.addEventListener('touchend', handleTouchEnd)
    }
  }

  onMounted(() => {
    scale_ref.value?.addEventListener('touchstart', handleTouchStart)
  })

  onBeforeUnmount(() => {
    scale_ref.value?.removeEventListener('touchstart', handleTouchStart)
  })

  return { scale, scale_style, scale_ref }
}
