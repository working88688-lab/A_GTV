<script setup lang="ts">
import type { VideoCommentItem } from '~/types'

const props = defineProps<{
  id: number | string
  list?: VideoCommentItem[]
}>()
const emit = defineEmits<{
  'update:show': [e: boolean]
  'comment': []
}>()

const __ = useNuxtApp()
const commentInputValue = ref()
function onClose() {
  emit('update:show', false)
}

function onComment() {
  if (!commentInputValue.value) {
    return __.$Toast('请输入内容')
  }
  __.$Api.Video.pushComment({
    mv_id: props.id,
    comment: commentInputValue.value,
  }).finally(() => {
    commentInputValue.value = ''
  })
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    v-bind="$attrs"
    close-on-click-overlay
    position="bottom"
    :style="{ height: '70%' }"
    :lock-scroll="false"
    teleport="body"
    @click-overlay="onClose"
  >
    <div class="container">
      <div class="video-comment-header">
        <span>全部{{ list?.length }}条评论</span>
        <van-icon name="cross" class="p-1" @click.stop="onClose" />
      </div>
      <div class="scroll-container">
        <dx-list :is-empty="list?.length === 0">
          <video-comment-item v-for="(item, index) in list" :key="index" :item="item" />
        </dx-list>
      </div>
      <dx-comment-input v-model="commentInputValue" :fixed="false" @submit="onComment" />
    </div>
  </van-popup>
</template>

<style lang="less" scoped>
.video-comment-header {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 45px;
  text-align: center;
  padding: 0 0.3rem;
  box-sizing: border-box;
  color: #000;
  span {
    flex: 1;
    font-size: 14px;
    font-weight: 500;
  }
  img {
    width: 24px;
    height: 24px;
  }
}
</style>
