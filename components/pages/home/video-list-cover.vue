<script setup lang="ts">
import type { VideoItem } from '~/types';

const props = defineProps<{
  list: VideoItem[],
  hideInfo?: boolean
}>()

</script>

<template>
  <div class="video-list-wrapper dx-grid-2 px-0" v-if="props.list.length">
    <video-item
      v-for="(item, _index) in props.list"
      :key="item.id + _index"
      :item="item"
      :hide-info="hideInfo"
    />
  </div>
</template>

<style lang="less" scoped>
.video-list-wrapper {
  gap: 12px 7px;
}
</style>
