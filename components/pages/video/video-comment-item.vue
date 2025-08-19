<template>
  <div class="flex p-1">
    <dx-avatar :item="item.member" />
    <div class="ml-1 flex flex-1 flex-col">
      <div class="flex items-center justify-between">
        <span class="text-xs flex-1 text-base">{{ item.member?.nickname }}</span>
        <dx-btn-like
          class="!text-base4"
          :id="item.id"
          :like="item.is_like"
          :likes="item.like_num"
          :size="0.54"
          :params="{
            commentId: item.id
          }"
          api="api/mvComment/like"
          :use-toast="false"
          align="row"
          :axiosConfig="{ successCode: 251 }"
        ></dx-btn-like>
        <span class="flex items-center"></span>
      </div>
      <div class="my-1 text-normal text-base3">{{ item.comment }}</div>
      <div class="flex items-center justify-between text-base3">
        <span class="text-sm">{{ item.created_at }}</span>
        <div class="flex items-center">
          <span class="flex items-center" @click.stop="onComment">
            <van-icon name="chat-o" class="ml-2 mr-1" />

            <span class="flex-1 text-base">{{ item.reply_num }}</span>
          </span>
          <van-icon class="ml-2.5 mr-1 w-2 p-1" name="ellipsis" @click.stop="onClose" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { VideoCommentItem } from '~/types'
const props = defineProps<{
  item: VideoCommentItem
}>()

const emit = defineEmits<{
  comment: []
  close: []
}>()
const __ = useNuxtApp()

const onComment = () => {
  emit('comment')
}

const onClose = () => {
  emit('close')
}

useDeactivated(onClose)
</script>
