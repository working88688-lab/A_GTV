<template>
  <span class="dx-status-tip" :class="[classNames]">
    {{ props.isEnd ? '完结' : '连载' }}
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  isEnd?: boolean
}>()


const classNames = computed(() => {
  return props.isEnd ? 'is-end' : undefined
})
</script>

<style lang="postcss" scoped>
.dx-status-tip {
  color: #1a9fec;
  background-color: rgba(26, 159, 236, 0.3);
  border: 1px solid rgba(26, 159, 236, 0.3);
  text-align: center;
  padding: 2px 6px;
  border-radius: 4px;
  &.is-end {
    color: #ff2e31;
    background-color: rgba(232, 62, 86, 0.3);
    border: 1px solid rgba(232, 62, 86, 0.3);
  }
}
</style>
