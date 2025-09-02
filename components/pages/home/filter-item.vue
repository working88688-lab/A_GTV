<script setup lang="ts">
import type { FilterPageItem } from '~/types';

const props = defineProps<{
  item: FilterPageItem
  isVideo?: boolean
}>()
</script>

<template>
  <dx-stack-link
    :id="item.id"
    :item="item"
    class="mb-2.1 flex w-full flex-col items-center last:mb-0"
  >
    <dx-cover :class="`card-item-thumb mr-1 ${isVideo ? 'video' : ''}`" :poster="item[isVideo ? 'cover_thumb_url' : 'image_url']">
      <div class="card-info text-sm text-base3">
        <span>{{ $Utils.formatNumber(isVideo ? item.rating : item.play_count) }}次播放</span>
        <span>{{ isVideo ? item.duration_str : `更新至第${item.video_count}集` }}</span>
      </div>
    </dx-cover>
    <div class="filter-title text-base3 text-base w-full py-[8px]">{{ item.title }}</div>
    <div v-if="isVideo" class="flex w-full">
      <dx-avatar-info :item="item.user" :avatar-props="{size: 0.64}"/>
    </div>
  </dx-stack-link>
</template>

<style lang="less" scoped>

.card-item-thumb {
  position: relative;
  width: 171px;
  height: 218px;

  &.video {
    height: 96px;
  }

  .card-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
    padding: 0 10.5px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
.filter-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>