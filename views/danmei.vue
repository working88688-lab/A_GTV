<script setup lang="ts">
import type { DanMeiCatItem } from '~/types'

const router = useRouter()
const nowData = ref()
const { execute, loading, refresh, result, isEmpty } = useFetchList<any>({
  api: '/api/drama/index',
  fields: 'data',
  success() {
    if (!nowData.value) {
      nowData.value = {
        ...result.value.data,
      }
    }
  },
  immediate: true,
})
const toList = (item:DanMeiCatItem) => {
  if(item.type === 'all') {
    router.push(`/home/filter-page?type=0&label=order&value=`)
    return
  }
  router.push(`/danmei/danmei-tab-list?label=${item.label}&type=${item.value}`)
}
</script>

<template>
  <div ref="containerRef" class="container">
    <!-- 搜索  start -->
    <search-bar />
    <!-- 搜索  end -->
    <!-- 广告  start -->
    <dx-ads v-if="nowData?.ads?.length" class="mt-[17px]" :list="nowData?.ads" />
    <!-- 广告  start -->
    <!-- 列表 start -->
    <dx-list
      class="px-2.2"
      v-model:loading="loading"
      :pullup="execute"
      is-end
      :is-empty="isEmpty"
      :is-ready="!loading"
      :pull-down-refresh="refresh"
    >
    <!-- 分类 start-->
      <dx-x-list class="mt-[17px]" v-if="nowData?.cat?.items?.length" :scrollbar="false">
        <ul class="flex justify-between items-center gap-x-[10px]">
            <li class="cat-li" v-for="(item, index) in nowData.cat.items" :key="index" @click="toList(item)">
                {{item.label}}
            </li>
        </ul>
      </dx-x-list>
    <!-- 分类 end -->
    <!-- 剧集各分类列表 end -->
      <template v-if="nowData?.data?.length">
        <danmei-list v-for="item in nowData.data" :data="item" :key="item.type"/>
      </template>
    <!-- 剧集各分类列表 end -->
    </dx-list>
    <!-- 列表 end -->
  </div>
</template>
<style lang="less" scoped>
.cat-li {
  width: max-content;
  height: 25px;
  padding: 0 12px;
  line-height: 25px;
  color: var(--dx-base3-color);
  background: var(--dx-base10-color);
  border-radius: 12.5px;
}
</style>
