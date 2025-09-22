<script setup lang="ts">
const { activeTab } = useUrlTab({
  name: 'type',
})

const scrollTop2 = ref(0)
function onScroll2(e: number) {
  scrollTop2.value = e
}
</script>

<template>
  <div class="container">
    <exchange-tab @scroll="onScroll2" />
  </div>
</template>

<style lang="postcss" scoped>
.container {
  &.is-fixed {
    :deep(.van-tabs__wrap) {
      background-color: var(--dx-container-color);
    }
  }
}
:deep(.van-tabs__wrap) {
  position: fixed;
  /* top: constant(safe-area-inset-bottom);
  top: env(safe-area-inset-bottom); */
  left: auto;
  width: var(--device-width);
  height: var(--van-nav-bar-height);
  z-index: 1;
}
</style>
