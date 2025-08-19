<template>
  <div ref="target">
    <slot :isIntersecting="targetIsVisible"></slot>
  </div>
</template>

<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'

const emit = defineEmits<{
  observe: [e: boolean]
}>()

const target = ref(null)
const targetIsVisible = ref(false)

const { stop, resume, pause } = useIntersectionObserver(target, ([{ isIntersecting }]) => {
  targetIsVisible.value = isIntersecting

  emit('observe', isIntersecting)
})

onActivated(() => {
  resume()
})

onDeactivated(() => {
  pause()
})

onBeforeUnmount(() => {
  stop()
})
</script>
