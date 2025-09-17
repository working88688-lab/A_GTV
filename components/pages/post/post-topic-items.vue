<script setup lang="ts">
import type { ApiLike, BannerItem, TopicItem } from '@types'

const props = withDefaults(
  defineProps<{
    api: string
    params?: Record<string, any>
  }>(),
  {
  },
)

const __ = useNuxtApp()
const api = __.$Api.createApi({ url: props.api, method: 'post' }) as unknown as ApiLike

const {
  data,
  execute: refresh,
} = useMyFetch<{
  list: TopicItem[]
  notice: string
  topics_title: string
  ads: BannerItem[]
}>({
  api,
  immediate: true,
  params: {
    ...props.params,
    page: 1,
    size: 6,
  },
})

defineExpose({
  refresh,
})
</script>

<template>
  <div>
    <dx-ads :list="data?.ads" />
    <dx-notice-bar :text="data?.notice" />

    <template v-if="data.list?.length">
<!--      <dx-more-link-->
<!--        :title="data.topics_title"-->
<!--        :to="`/tag?_type=post_topic&${format_url_params({-->
<!--          api: props.api,-->
<!--          title: data.topics_title,-->
<!--          ...props.params,-->
<!--        })}`"-->
<!--        class="my-1"-->
<!--        more-text=""-->
<!--        border-->
<!--      />-->
      <div class="grid grid-cols-3 gap-1 mt-1">
        <dx-link
          v-for="item in data.list"
          class="cover-item relative bg-base1 text-center text-base w-[109px] h-[75px]"
          :to="`/post/topic?${format_url_params({
            id: item.id.toString(),
            title: item.name,
          })}`"
        >
          <dx-image class="rounded-sm" no-bg :src="item.bg_thumb" />
          <div
            class="translate-50 absolute left-1/2 top-1/2 z-10 w-full whitespace-nowrap text-center text-sm text-white"
          >
            <div class="w-full text-normal truncate px-1">
              {{ item.name }}
            </div>
            <div class="text-sm text-base3">
              {{ $Utils.formatNumber(item.post_num || 0) }}个帖子
            </div>
          </div>
        </dx-link>
      </div>
    </template>
  </div>
</template>

<style scoped>

</style>
