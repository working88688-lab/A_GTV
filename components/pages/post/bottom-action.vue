<script setup lang="ts">
import type { PostItem } from '~/types'

const props = defineProps<{
  viewNum: number
  commentNum: number
  item: PostItem
}>()

const __ = useNuxtApp()
</script>

<template>
  <div class="flex whitespace-nowrap">
    <span class="mr-auto flex items-center">
      <van-icon name="eye-o" size="0.6rem" />
      <span class="ml-0.5">{{ $Utils.formatNumber(viewNum) }}</span>
    </span>
    <span class="flex-center mr-auto">
      <slot name="like" />
    </span>
    <div class="flex-center mr-auto">
      <van-icon name="chat-o" size="0.6rem" />
      <span class="ml-0.5">{{ $Utils.formatNumber(commentNum) }}</span>
    </div>
    <dx-link class="flex items-center justify-end" to="/share/index" @click.stop>
      <van-icon class="mr-0.5" name="share-o" size="0.6rem" />
      分享
    </dx-link>
  </div>
</template>
