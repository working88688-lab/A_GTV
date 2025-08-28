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
  <dx-stack-link :id="item.id" class="video-card-h text-base3 flex items-center" :is-link="isLink">
    <div class="card-thumb relative overflow-hidden rounded-sm">
      <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.cover_thumb_url">
        <dx-pay-type class="absolute text-tiny" :coins="item.coins" />
      </dx-cover>
      <img
        v-if="showBtn"
        class="translate-50 absolute left-1/2 top-1/2 !size-4"
        src="~/assets/images/startPlay.png"
        alt=""
      >
      <div class="linear-bg absolute bottom-0 left-0 right-0 flex justify-between p-[4px] text-sm">
        <span>{{ $Utils.formatNumber(item.rating) }}播放</span>
        <span>{{ item.duration_str }}</span>
      </div>
      <slot name="cover" />
    </div>
    <div class="card-info flex flex-col justify-between text-sm">
      <h6 class="my-[2px] line-clamp-2">
        {{ item.title }}
      </h6>
      <div class="flex items-center justify-between">
        <dx-avatar-info :item="item.user" :avatar-props="{size: 0.88}"/>
        <span class="text-base8">{{ $Utils.formatNumber(item.like) }}点赞</span>
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.video-card-h {
  height: 96px;
  gap: 10px;

  .card-thumb {
    flex: 1;
  }

  .card-info {
    width: 174px;
    height: 100%;

    :deep(.truncate) {
      color: var(--dx-base3-color);
      font-size: 12px;
    }
  }
}
.image-cover {
  height: 100px;
}
</style>
