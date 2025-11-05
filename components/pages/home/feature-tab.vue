<script setup lang="ts">
import type { TabItem } from '~/types'

const duration = ref(0)
const animated = ref(false)
const activeTab = ref(1)

const { data, loading, isError } = useMyFetch<TabItem[]>({
  api: '/api/tabnew/index',
  immediate: true,
  params: {},
  success() {
    const currentIndex = data.value.findIndex(tab => tab.current)
    activeTab.value = currentIndex < 0 ? 0 : currentIndex
    nextTick(() => {
      animated.value = true
      // 延迟恢复duration
      setTimeout(() => {
        duration.value = 0.3
      }, 50)
    })
  },
})
</script>

<template>
  <div class="tab-container mt-2.2">
    <dx-tabs
      v-model:active="activeTab"
      class="first-no-padding"
      gap="18px"
      shrink
      :duration="duration"
      theme="line"
      stop-propagation
      :animated="animated"
      :swipeable="animated"
    >
      <template #nav-bottom>
        <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />

        <dx-empty v-if="isError" />
      </template>
      <van-tab
        v-for="(tab, index) in data"
        :key="tab.id"
        :title="tab.name"
        :name="index"
      >
        <!-- 关注 -->
        <tab-follow-item v-if="tab.type === 1 && duration" :item="tab" />
        <!-- 正太 shota -->
        <dx-webview v-else-if="tab.type === 3" :key="tab.h5_url" :url="tab.h5_url" />
        <!-- 推荐 和 其他 -->
        <tab-recommend-item v-else-if="tab.type !== 1 && tab.type !== 3" :item="tab" />
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.tab-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  position: relative;
}
</style>
