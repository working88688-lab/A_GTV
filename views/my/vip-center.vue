<script setup lang="ts">
const { activeTab } = useUrlTab({
  name: 'type',
})

const scrollTop = ref(0)
function onScroll(e: number) {
  scrollTop.value = e
}

const scrollTop2 = ref(0)
function onScroll2(e: number) {
  scrollTop2.value = e
}

const isFixed = computed(() => {
  return activeTab.value === 0 ? scrollTop.value > 40 : scrollTop2.value > 40
})
</script>

<template>
  <div class="container" :class="{ 'is-fixed': isFixed }">
    <dx-tabs v-model:active="activeTab" theme="line" center>
      <template #nav-left>
        <nuxt-icon
          class="!absolute z-10 text-white left-0 top-0 p-1.5 text-4xl"
          name="arrow-left"
          @click="$router.back"
        />
      </template>
      <template #nav-right>
        <dx-link class="!absolute z-10 text-base3 right-0 top-0.5 p-1.5 text-sm" to="/my/recharge-records">
          充值明细
        </dx-link>
      </template>
      <van-tab title="会员中心">
        <vip-tab @scroll="onScroll" />
      </van-tab>
      <van-tab title="金币钱包">
        <exchange-tab @scroll="onScroll2" />
      </van-tab>
    </dx-tabs>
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
