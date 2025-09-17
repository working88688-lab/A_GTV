<script setup lang="ts">
import type { ApiLike, BannerItem, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: number
}>()

const __ = useNuxtApp()
const globalStore = useGlobalStore()
const { mv_nag_tab } = globalStore.homeConfig
const sort = ref(mv_nag_tab?.[0].name)
const restData = ref()
const banners = ref<BannerItem[]>([])
const mid_style_category = ref<any[]>([])
const mid_style_recommend = ref<any[]>([])

const is_recommend = props.item.name === '推荐'

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    sort,
    ...(props.item?.params ?? {}),
  },
  success() {
    if (result.value.data?.banner?.length) {
      banners.value = result.value.data.banner
    }

    if (!mid_style_category.value.length && result.value.data?.mid_style_category?.length) {
      mid_style_category.value = result.value.data.mid_style_category
    }

    if (!mid_style_recommend.value.length && result.value.data?.mid_style_recommend?.length) {
      mid_style_recommend.value = result.value.data.mid_style_recommend
    }
  },
  immediate: true,
  startRefreshEmptyData: false,
  fields: is_recommend ? 'bot_style_one' : 'bot_style_two',
  usePageSize: false,
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGtvApi({ url, method: 'post' })
}

function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
  })
}

// 切换tab
function onClickTab(data: any) {
  console.log(data)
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
      <dx-ads v-if="banners.length" class="px-2.2 mt-2.5" :list="banners" />
      <!-- 标签 -->
      <dx-labels v-if="mid_style_category.length" class="px-2.2 !mt-0" :items="mid_style_category.slice(0, 12)" />

      <!-- tab -->
      <dx-tabs
        v-model:active="sort"
        shrink
        theme="line"
        @click-tab="onClickTab"
      >
        <van-tab v-for="el in mv_nag_tab" :title="el.name" />
      </dx-tabs>
      <!-- 列表 -->
      <video-list-cover class="mt-2 px-2.2" :list="listData" />
    </dx-list>
  </div>
</template>

<style lang="less" scoped></style>
