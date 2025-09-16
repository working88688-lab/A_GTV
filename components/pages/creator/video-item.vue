<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
    replace?: boolean
    showTop?: boolean
    isLink?: boolean
    type?: 0 | 1
    hideInfo?: boolean
  }>(),
  {
    item: () => ({}) as unknown as VideoItem,
    replace: false,
    showTop: true,
    isLink: true,
    type: 1,
    hideInfo: false
  },
)
</script>

<template>
  <dx-stack-link
    :id="props.item.id"
    :item="item"
    :replace="replace"
    :is-link="isLink"
    class="flex w-full flex-col items-center"
  >
    <dx-cover class="card-item-thumb" :poster="item.cover_thumb_url">
      <!-- <div v-if="item.is_top && showTop" class="video_top">
        <img src="~/assets/images/icon_video_top.png">
      </div> -->
      <dx-pay-type
        :coins="item.coins"
        class="absolute"
      />
      <slot name="icon" />
    </dx-cover>
    <div class="card-right-info flex flex-col justify-around text-base text-base3">
      <div class="video-title line-clamp-2 text-base">
        {{ item.title }}
      </div>
      <div v-if="!hideInfo" class="flex items-center text-sm text-base3">
        <div class="flex items-center">
          <img class="size-[18px] mr-0.5" src="~/assets/images/home/video-views.png">
          {{ $Utils.formatNumber(item.rating) }}
        </div>
        <div class="ml-auto flex items-center">
          {{ item.duration_str }}
        </div>
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.card-item-thumb {
  width: 100%;
  height: 94px;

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
.card-right-info {
  width: 100%;

  .video-title {
    color: var(--dx-video-title-color);
    margin: 4px 0 7.5px;
    line-height: 1.5;
    /* height: 39px; */
  }
}
</style>
