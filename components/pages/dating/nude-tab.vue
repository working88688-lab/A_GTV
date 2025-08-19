<script setup lang="ts">
import type { BannerItem, NudeItem, TabItem } from '~/types'

interface Result {
  ads: BannerItem[]
  run_light: string
  tab: TabItem[]
  isEnd?: boolean
  isEmpty?: boolean
}

const { activeTab, updateActiveTab } = useActiveTab({
  key: 'current',
})

const { data, loading: init } = useMyFetch<Result>({
  api: 'api/chat/tab',
  immediate: true,
  success() {
    updateActiveTab(data.value.tab)
    // @ts-ignore
    execute()
  },
})

const tag = computed(() => {
  return data.value?.tab?.[activeTab.value]?.params?.tag ?? ''
})

const { listData, execute, loading, isEmpty, isEnd, effect, refresh } = useFetchList<NudeItem>({
  api: 'api/chat/list',
  params: {
    tag,
  },
})
</script>

<template>
  <dx-list-view
    v-if="data?.tab?.length"
    :list-props="{
      loading,
      isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: false,
    }"
    :loading="effect"
    :is-empty="isEmpty"
    :is-end="isEnd"
  >
    <dx-spin v-show="init" />
    <template #header>
      <div class="px-1">
        <dx-ads class="mt-0.5" :list="data.ads" />
        <dx-notice-bar class="my-1" :text="data.run_light" />
      </div>
    </template>
    <template #tabs>
      <dx-tabs
        v-model:active="activeTab"
        class="text-sm"
        static
        shrink
        type="card"
        stop-propagation
      >
        <van-tab v-for="tab in data?.tab" :key="tab.id" :title="tab.name" />
      </dx-tabs>
    </template>
    <template #list>
      <div class="dx-grid-2">
        <nude-item v-for="item in listData" :key="item.id" :item="item" />
      </div>
    </template>
  </dx-list-view>
</template>

<style scoped>

</style>
