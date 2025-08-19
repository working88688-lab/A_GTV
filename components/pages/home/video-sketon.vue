<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = defineProps<{
  item: VideoItem
}>()
</script>

<template>
  <div class="h-full text-[#c5c5c5]">
    <div class="relative overflow-hidden rounded-sm">
      <dx-image :src="item.thumb_cover" />
      <img class="translate-50 absolute left-1/2 top-1/2 !size-5" src="~/assets/images/startPlay.png" alt="">
    </div>
    <!-- <p class="mt-0.5 line-clamp-2">{{ item.title }}</p> -->
    <!-- <div class="flex items-center justify-between">
      <p class="flex-center">
        <van-icon name="eye-o" size="0.5rem" />
        <span class="ml-0.5">{{ item.count_play }}</span>
      </p>
      <p class="flex-center">
        <van-icon name="good-job-o" size="0.5rem" />
        <span class="ml-0.5">{{ item.count_like }}</span>
      </p>
    </div> -->
  </div>
</template>
