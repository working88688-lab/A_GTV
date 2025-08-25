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
      <!-- 标签 -->
      <dx-labels class="px-2.2" :items="[]"/>

      <!-- 列表 -->
      <video-list-cover :list="listData"/>
    </dx-list>
  </div>
</template>

<style lang="less" scoped></style>