<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
    showBtn?: boolean
    isLink?: boolean
    showComment?: boolean
  }>(),
  {
    item: () => ({}) as unknown as VideoItem,
    isLink: true,
    showBtn: false,
    showComment: true,
  },
)
</script>

<template>
  <dx-stack-link :id="item.id" class="text-[#c5c5c5]" :is-link="isLink">
    <div class="relative overflow-hidden rounded-sm">
      <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb_cover">
        <dx-pay-type class="absolute left-0 top-0 text-tiny" :coins="item.coins" />
      </dx-cover>
      <img
        v-if="showBtn"
        class="translate-50 absolute left-1/2 top-1/2 !size-4"
        src="~/assets/images/startPlay.png"
        alt=""
      >
      <div class="linear-bg absolute bottom-0 left-0 right-0 flex justify-between p-[4px] text-sm text-white">
        <span>{{ $Utils.formatNumber(item.count_play) }}播放</span>
        <span>{{ item.duration_str }}</span>
      </div>
      <slot name="cover" />
    </div>
    <h6 class="my-[2px] line-clamp-2 text-normal text-white">
      {{ item.title }}
    </h6>
    <div v-if="showComment" class="text-sm">
      {{ item.refresh_text }}/评论{{ $Utils.formatNumber(item.count_comment) }}
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.image-cover {
  height: 100px;
}
</style>
