<script setup lang="ts">
import type { PostItem } from '~/types'

const props = withDefaults(defineProps<{
  viewNum: number
  commentNum: number
  item: PostItem,
  hasShare?: boolean
}>(),{
  hasShare: false
}) 

const __ = useNuxtApp()
</script>

<template>
  <div class="flex justify-between whitespace-nowrap">
    <span class="flex items-center">
      <van-icon name="eye-o" size="0.6rem" />
      <span class="ml-0.5">{{ $Utils.formatNumber(viewNum) }}</span>
    </span>
    <div class="flex-center">
      <van-icon name="chat-o" size="0.6rem" />
      <span class="ml-0.5">{{ $Utils.formatNumber(commentNum) }}</span>
    </div>
    <span class="flex-center">
      <slot name="like" />
    </span>
    <dx-link v-if="hasShare" class="flex items-center justify-end" to="/share/index" @click.stop>
      <van-icon class="mr-0.5" name="share-o" size="0.6rem" />
      分享
    </dx-link>
  </div>
</template>
