<script setup lang="ts">
import type { ApiLike, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const __ = useNuxtApp()
const globalStore = useGlobalStore()
const restData = ref()
const { mv_nag_tab } = globalStore.homeConfig
const sort = ref(mv_nag_tab?.[0].name)

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
    sort: sort.value,
  },
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
  },
  immediate: true,
  fields: 'bot_style_two',
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGtvApi({ url, method: 'post' })
}

function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
    sort: sort.value,
  })
}
</script>

<template>
  <div class="container">
    <dx-list
      v-model:loading="loading"
      :pullup="execute"
      :is-end="isEnd"
      :is-empty="isEmpty"
      :pull-down-refresh="refresh"
    >
      <focus-list v-if="restData?.idol?.length" :items="restData.idol" />
      <!-- 广告 -->
      <dx-ads v-if="restData?.list_ads?.length" class="px-2.2 mt-2.5" :list="restData?.list_ads" />
      <!-- 正太标签 -->
      <shota-type class="mt-2.5" />

      <!-- tab -->
      <dx-tabs
        v-model:active="sort"
        shrink
        theme="line"
        @click-tab="fetchData"
      >
        <van-tab v-for="el in mv_nag_tab" :title="el.name" :name="el.sort" />
      </dx-tabs>
      <!-- 列表 -->
      <video-list-cover class="mt-2 px-2.2" :list="listData" />
    </dx-list>
  </div>
</template>

<style lang="less" scoped></style>
