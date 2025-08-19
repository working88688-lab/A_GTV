<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
    index?: number
    isLink?: boolean
  }>(),
  {
    item: undefined,
    index: 0,
    isLink: false,
  },
)
</script>

<template>
  <dx-stack-link :id="item?.id" replace class="collection-item-default">
    <div class="collection_card_thumb">
      <!-- <div v-if="props.item.is_top === 1" class="video_is_top">
        置顶
      </div> -->
      <dx-image :src="props.item.thumb_cover" class="collection_card_thumb_img" />
      <span v-if="index >= 0" class="index">{{ index + 1 }}</span>
      <span class="duration_str">{{ item?.duration_str }}</span>
    </div>
    <div class="info">
      <div class="title truncate">
        {{ props.item?.title }}
      </div>
      <!-- <div class="subtitle">{{ props.item?.like_count ?? props.item?.like ?? 0 }}人喜欢</div> -->
      <!-- <div class="subtitle">共{{ props.item?.video_count || 0 }}集</div> -->
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.collection-item-default {
  padding: 0.2rem 0;
  display: flex;
  align-items: center;
  position: relative;
  flex-direction: column;
  .collection_card_thumb {
    position: relative;
  }
  .collection_card_thumb_img {
    width: 112px;
    height: 60px;
    border-radius: 0.1rem;
    position: relative;
    z-index: 1;
    position: relative;
    overflow: hidden;
  }

  .info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    .title {
      padding: 0.1rem 0;
      font-size: 12px;
      /* color: var(--dx-title-color); */
    }

    .subtitle {
      padding-top: 0.1rem;
      font-size: 0.35rem;
      /* color: var(--dx-base2-color); */
    }
  }

  .video_is_top {
    z-index: 9;
    position: absolute;
    left: 0.13rem;
    top: 0.13rem;
    padding: 0.1rem 0.13rem;
    color: white;
    border-radius: 5px;
    background-image: linear-gradient(to left, #6de6fb, #428af7);
    font-size: 12px;
  }
  .index {
    position: absolute;
    z-index: 2;
    top: 2px;
    left: 2px;
    background-color: rgba(0, 0, 0, 0.4);
    color: white;
    font-size: 0.25rem;
    border-radius: 2px;
    padding: 1px 6px;
  }
  .duration_str {
    position: absolute;
    z-index: 2;
    bottom: 2px;
    right: 2px;
    background-color: rgba(0, 0, 0, 0.4);
    color: white;
    font-size: 0.25rem;
    border-radius: 2px;
    padding: 1px 6px;
  }
}
</style>
