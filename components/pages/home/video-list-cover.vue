<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = defineProps<{
  list: VideoItem[]
  hideInfo?: boolean
}>()
</script>

<template>
  <div v-if="props.list.length" class="video-list-wrapper dx-grid-2 px-0">
    <video-item
      v-for="(item, _index) in props.list"
      :key="item.id + String(_index)"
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
