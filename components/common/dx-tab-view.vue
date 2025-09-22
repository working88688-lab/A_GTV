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
    isGtv?: boolean
    dataKey?: string
  }>(),
  {
    labelKey: 'title',
    defaultKey: 'current',
    recKey: 'recommend',
    params: {},
    isGtv: false,
  },
)

const { activeTab, duration, updateActiveTab } = useActiveTab({
  key: props.defaultKey,
})

const { data, loading, isError, result } = (props.isGtv ? useGtvFetch : useMyFetch)<TabItem[]>({
  api: props.api,
  immediate: true,
  params: props.params,
  success() {
    // activeTab.value = data.value.findIndex(it => it.type === 'home')
    if (props.dataKey) {
      const list = (result.value?.data as unknown as TabItem)[props.dataKey]
      updateActiveTab(list ?? [])
      data.value = list

      return
    }
    updateActiveTab(data.value ?? [])
  },
})

function scrollTo(name: number) {
  activeTab.value = name
}

defineExpose({
  scrollTo,
})
</script>

<template>
  <dx-tabs
    v-model:active="activeTab"
    class="first-no-padding"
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
        v-if="Math.abs(activeTab - index) <= 3"
        name="tab"
        :active-tab
        :tab
        :index
        :is-rec="tab.type === props.recKey"
      />
    </van-tab>
  </dx-tabs>
</template>
