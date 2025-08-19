<template>
  <div class="dx-scroll-container">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  gap?: number
}>()

const gap_rem = computed(() => {
  return props.gap ? `${props.gap / 37.5}rem` : 0
})
</script>

<style lang="postcss" scoped>
.dx-scroll-container {
  --gap: v-bind(gap_rem);
  max-height: calc(100vh - var(--gap));
}
</style>
