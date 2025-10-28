<script setup lang="ts">
const activeTab = ref(0)
</script>

<template>
  <dx-tabs
    v-model:active="activeTab"
    class="text-medium first-no-padding tabs"
    gap="16px"
    shrink
    theme="line"
    stop-propagation
  >
    <van-tab title="色图">
      <picture-tab
        :active="activeTab === 0"
        api="api/image/index"
        title="色图"
        type="images"
      />
    </van-tab>
    <van-tab title="种子">
      <seed-tab :active="activeTab === 1" />
    </van-tab>
    <van-tab title="黄油">
      <game-tab />
    </van-tab>
  </dx-tabs>
</template>

<style scoped lang="less">
.tabs {
  --van-padding-xs: 16px;
}
</style>
