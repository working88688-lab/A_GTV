<script setup lang="ts">
import type { ApiLike, TabItem } from '~/types';

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()


const __ = useNuxtApp()
const globalStore = useGlobalStore()
const restData = ref()

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
    console.log(result.value);
    console.log(listData);
    
    
  },
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
}

function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
  })
}

// 切换tab
function onClickTab(data: any) {
  console.log(data);
  
}

onMounted(() => {
  fetchData()
})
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
      <dx-ads v-if="restData?.banner?.length" class="px-2.2" :list="restData?.banner" />
      <!-- 正太标签 -->
      <shota-type class="mt-2.5"/>

      <!-- tab -->
      <dx-tabs 
        shrink 
        theme="line"
        class="mt-2.2"
        @click-tab="onClickTab"
      >
        <van-tab v-for="item in globalStore.labelList" :title="item.title"/>
      </dx-tabs>
      <!-- 列表 -->
      <video-list-cover class="mt-2" :list="listData"/>
    </dx-list>
  </div>
</template>

<style lang="less" scoped></style>