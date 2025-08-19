<script setup lang="ts">
import type { TabItem } from '~/types'

const props = withDefaults(
  defineProps<{
    api: any
    params?: any
    listTabsConfig?: any
    labelKey?: 'title' | 'name'
    listProps?: any
    type?: string
  }>(),
  {
    labelKey: 'title',
  },
)

function is_recommend(tab_item: TabItem) {
  return tab_item.type === 'recommend'
}

const { activeTab, duration, updateActiveTab } = useActiveTab({
  key: 'current',
})

const { data, loading } = useMyFetch<TabItem[]>({
  api: props.api,
  immediate: true,
  params: props.params,
  success() {
    updateActiveTab(data.value ?? [])
  },
})
</script>

<template>
  <dx-tabs
    v-model:active="activeTab"
    class="text-medium first-no-padding"
    gap="8px"
    shrink
    :duration="duration"
    stop-propagation
  >
    <template #nav-bottom>
      <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />
    </template>
    <van-tab v-for="(item, index) in data" :key="index" :title="item[props.labelKey]">
      <dx-resource-list
        v-if="item.type !== 'follow'"
        :api="item.api_list"
        :type="props.type"
        :list-props="props.listProps"
        :loading-when-refresh="false"
        :list-tabs-config="listTabsConfig"
        :params="{ ...item.params_list, size: is_recommend(item) ? 5 : 12 }"
        :is-recommend="is_recommend(item)"
      >
        <template #recommend="{ items, mid_conf }">
          <slot name="recommend" :mid_conf="mid_conf" :tab="item" :items="items" />
        </template>
        <template #list="{ items }">
          <slot name="list" :is-recommend="is_recommend(item)" :tab="item" :items="items" />
        </template>
      </dx-resource-list>
      <slot v-else name="follow" :tab="item" />
    </van-tab>
  </dx-tabs>
</template>
