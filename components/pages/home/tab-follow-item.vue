<script setup lang="ts">
import type { ApiLike, TabItem, VideoItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const __ = useNuxtApp()
const videoList = ref<VideoItem[]>([])

const noFocus = computed(() => Boolean(videoList))

const { execute, loading, refresh, result, isEnd } = useFetchGtvList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    videoList.value = result.value.data?.vlist || []
  },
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
      :is-empty="videoList.length === 0"
      :pull-down-refresh="refresh"
    >
      <!-- 没有关注人 -->
      <template v-if="noFocus">
        <div class="no-focus">
          <h3 class="text-2xl">
            你还没有关注人哟
          </h3>
          <p class="text-sm mt-2">
            已关注了?别着急,他们最近没有更新呢
          </p>
        </div>
        <div class="py-3.5 text-base3 text-default text-center">
          - 为您推荐部分优质用户 -
        </div>
      </template>
      <feature-item
        v-for="el in videoList"
        :data="el"
        :type="props.type || ''"
        class="block mb-3.5 px-[11px]"
      />
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.no-focus {
  width: 100%;
  height: 140px;
  background: url('~/assets/images/home/bg_rec_follow_head.png') no-repeat;
  background-size: 100% 100%;
  padding: 0 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h3 {
    color: rgba(0,0,0,0.7);
    font-weight: bold;
  }
  p {
    color: rgba(0,0,0,0.5);
  }
}
</style>
