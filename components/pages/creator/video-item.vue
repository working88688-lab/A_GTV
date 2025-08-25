<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
    replace?: boolean
    showTop?: boolean
    isLink?: boolean
    type?: 0 | 1
  }>(),
  {
    item: () => ({}) as unknown as VideoItem,
    replace: false,
    showTop: true,
    isLink: true,
    type: 1,
  },
)
</script>

<template>
  <dx-stack-link
    :id="props.item.id"
    :item="item"
    :replace="replace"
    :is-link="isLink"
    class="mb-1 flex w-full flex-col items-center last:mb-0"
  >
    <dx-cover class="card_item_thumb mr-1" :poster="item.thumb_cover">
      
      <div v-if="item.is_top && showTop" class="video_top">
        <img src="~/assets/images/icon_video_top.png">
      </div>
      <dx-pay-type
        :coins="item.coins"
        class="absolute"
      />
    </dx-cover>
    <div class="card_right_info flex h-10 flex-1 flex-col justify-around text-base text-base3">
      <div class="video-title line-clamp-2 text-base">
        {{ item.title }}
      </div>
      <div class="flex items-center text-sm text-base3">
        <div class="flex items-center">
          <img class="size-[18px] mr-0.5" src="~/assets/images/home/video-views.png">
          {{ $Utils.formatNumber(item.count_play) }}
        </div>
        <div class="ml-auto flex items-center">
          {{ item.duration_str }}
        </div>
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.video-title {
  color: var(--dx-video-title-color);
  margin: 4px 0 7.5px;
  line-height: 1.5;
}
.card_item_thumb {
  width: 4.266rem;
  height: 2.4rem;

  .video_top {
    position: absolute;
    right: 0.13rem;
    top: 4px;

    img {
      width: 32px;
      height: 0.4rem;
    }
  }
}
</style>
