<script setup lang="ts">
import type { TabsProps } from 'vant'

import type { TabItem } from '~/types'

const props = withDefaults(
  defineProps<{
    api: any
    params?: any
    labelKey?: 'title' | 'name'
    listProps?: any
    resourceType?: string
    defaultKey?: string
    tabProps?: TabsProps
    recKey?: string
  }>(),
  {
    labelKey: 'title',
    defaultKey: 'current',
    recKey: 'recommend',
    params: {}
  },
)

const { activeTab, duration, updateActiveTab } = useActiveTab({
  key: props.defaultKey,
})


const { data, loading, isError } = useGtvFetch<TabItem[]>({
  api: props.api,
  immediate: true,
  params: props.params,
  success() {
    console.log(data.value, 'tab');
    // @ts-ignore
    data.value.unshift({
      api: 'api/mvnew/listOfTab',
      current: false,
      id: 26,
      name: '正太',
      params: {tabId: 26},
      type: 'shota'
    })
    updateActiveTab(data.value ?? [])
    activeTab.value = data.value.findIndex(it => it.type === 'home')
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
    theme="line"
    stop-propagation
    v-bind="tabProps"
  >
    <template #nav-bottom>
      <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />

      <dx-empty v-if="isError" />
    </template>
    <van-tab v-for="(tab, index) in data" :key="index" :title="tab[props.labelKey]">
      <slot
        name="tab"
        :active-tab
        :tab
        :index
        v-if="Math.abs(activeTab - index) <= 3"
        :is-rec="tab.type === props.recKey"
      />
    </van-tab>
  </dx-tabs>
</template>
