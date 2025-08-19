<template>
  <dx-stack-link :id="item.id" :isLink="isLink" :list="list" :api="api" :item="item" class="small_video_card">
    <div class="video_info">
      <p class="play_num">
        {{ item.count_play_str }}
        <span v-if="showTitle">{{ item.count_like }}点赞</span>
      </p>
      <p v-if="showTitle" class="title">{{ item.title }}</p>
    </div>
    <dx-image :src="item.thumb_cover" />
  </dx-stack-link>
</template>

<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = defineProps<{
  item: VideoItem
  showTitle?: boolean
  list?: VideoItem[]
  api?: string
  isLink?: boolean
}>()
</script>

<style lang="less" scoped>
.small_video_card {
  position: relative;
}

.video_info {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0.32rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent);

  .play_num {
    font-size: 0.32rem;
    color: #e6e6e6;
  }
  .title {
    font-size: 14px;
    color: #ffffff;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}

:deep(.dx-image) {
  height: 172px;
}
</style>
