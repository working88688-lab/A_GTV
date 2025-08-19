<script setup lang="ts">
import type { VideoItem } from '@types'

const props = defineProps<{
  item: VideoItem
  index?: number
  showRight?: boolean
  showTop?: boolean
}>()

const emit = defineEmits<{
  edit: [e: VideoItem]
}>()

function onEdit() {
  emit('edit', props.item)
}
</script>

<template>
  <dx-stack-link :mvType="props.item.mv_type === 1 ? 4 : 1" :index :id="props.item.id" :list="[props.item]" :is-link="props.item.status === 3">
    <div class="flex">
      <div class="w-full flex-1">
        <dx-cover class="aspect-w-16 aspect-h-10" :poster="item.thumb_cover">
          <div class="absolute left-0 bottom-0 right-0 linear-bg flex p-0.5">
            <span class="ml-auto text-sm">{{ item.duration_str }}</span>
          </div>

          <div v-if="item.is_top && showTop" class="absolute left-0 top-0 p-0.5 w-4.5">
            <img src="~/assets/images/icon_video_top.png">
          </div>
        </dx-cover>
      </div>
      <div v-if="props.showRight" class="ml-1 flex-1">
        <div class="line-clamp-2">
          {{ item.title }}
        </div>

        <div class="text-mred text-sm my-0.5">
          {{ item.reject_reason }}
        </div>
        <div class="flex text-sm text-base3">
          <div>{{ $Utils.formatNumber(item.count_like) }}赞</div>
          <div class="ml-1">
            {{ $Utils.formatNumber(item.count_play) }}播放
          </div>
        </div>
      </div>
    </div>
    <div class="flex mt-1 text-4xl">
      <van-icon class="ml-auto" name="ellipsis" @click.stop.prevent="onEdit" />
    </div>
  </dx-stack-link>
</template>

<style scoped>

</style>
