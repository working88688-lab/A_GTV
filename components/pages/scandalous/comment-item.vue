<script setup lang="ts">
import type { CommentItem } from '@types'

const props = withDefaults(defineProps<{
  id?: any
  isSub?: boolean
  item: CommentItem
  moreApi?: string
  avatarKey?: string
  userKey?: string
  itemKey?: string
  commentKey?: string
  createKey?: string
  contentKey?: string
}>(), {
  avatarKey: 'thumb_url',
  userKey: 'user',
  itemKey: 'id',
  commentKey: 'comment_id',
  createKey: 'created_at',
  contentKey: 'comment',
})

const emit = defineEmits<{
  comment: [e: CommentItem]
  loadMore: [e: { id: number, items: CommentItem[] }]
}>()

const __ = useNuxtApp()

const getMore = __.$Api.createApi({
  url: props.moreApi,
})

async function onLoadMore() {
  try {
    const res = await getMore({
      [`${props.itemKey}`]: props.id,
      [`${props.commentKey}`]: props.item.id,
    }) as any
    emit('loadMore', { id: props.item.id, items: res.data })
  }
  catch (error) {
    console.log('error: ', error)
  }
}

function onComment() {
  emit('comment', props.item)
}
</script>

<template>
  <div class="flex items-start">
    <dx-avatar
      class="mr-1 flex-shrink-0"
      :avatar-key="props.avatarKey"
      :size="1.1"
      :item="item[props.userKey]"
    />
    <div class="flex-1">
      <div class="flex items-start">
        <div>
          <div class="text-normal mb-1">
            {{ item?.[props.userKey]?.nickname || '游客' }}
            <div class="text-mini text-base3">
              {{ item[props.createKey] }}
            </div>
          </div>
          <p class="mb-1 text-normal">
            {{ item[props.contentKey] }}
          </p>
        </div>
      </div>
      <div class="flex items-center text-sm text-base3">
        <template v-if="!props.isSub">
          <van-icon name="edit" size="0.5rem" />
          <span class="text-base3 ml-0.5 mr-3" @click="onComment">回复</span>
        </template>
        <slot name="right" :comment="props.item" />
      </div>

      <div v-if="!props.isSub && item.comments?.length !== item.reply_num" class="mt-1 fit-content text-[#008fe9]">
        <div v-if="item.reply_num > 0 && props.moreApi && (!item.comments || item.comments.length < item.reply_num)" class="flex items-center text-sm" @click="onLoadMore">
          <van-icon class="mr-0.5" name="arrow-down" /> 展开全部评论
        </div>
      </div>
      <div v-if="item.comments?.length" class="mt-2">
        <comment-item
          v-for="sub_item in item.comments"
          :key="sub_item.id"
          class="mt-1"
          is-sub
          :item="sub_item"
          :create-key="props.createKey"
          :user-key="props.userKey"
          :avatar-key="props.avatarKey"
          :content-key="props.contentKey"
        >
          <template #right>
            <slot name="right" :comment="sub_item" />
          </template>
        </comment-item>
      </div>
    </div>
  </div>
</template>
