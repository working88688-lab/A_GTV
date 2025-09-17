<script setup lang="ts">
const activeTab = ref(0)

</script>

<template>
  <dx-tabs
    v-model:active="activeTab"
    class="text-medium first-no-padding"
    gap="8px"
    shrink
    theme="line"
    stop-propagation
  >
    <van-tab title="色图">
      <picture-tab :active="activeTab === 0"/>
    </van-tab>
    <van-tab title="种子">
      <seed-tab :active="activeTab === 1"/>
    </van-tab>
    <van-tab title="黄游">
      <game-tab/>
    </van-tab>

  </dx-tabs>
</template>
