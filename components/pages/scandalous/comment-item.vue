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
  subKey?: string
}>(), {
  avatarKey: 'thumb_url',
  userKey: 'user',
  itemKey: 'id',
  commentKey: 'comment_id',
  createKey: 'createdAt',
  contentKey: 'comment',
  subKey: 'child'
})

const emit = defineEmits<{
  comment: [e: CommentItem]
  loadMore: [e: { id: number, items: CommentItem[] }]
}>()

const __ = useNuxtApp()

const getMore = __.$Api.createGtvApi({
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
  <div class="flex items-start text-base3">
    <dx-avatar
      class="mr-1 flex-shrink-0"
      :avatar-key="props.avatarKey"
      :size="1.1"
      :item="item[props.userKey]"
    />
    <div class="flex-1">
      <div>
        <div class="text-normal mb-1 flex items-center justify-between">
          <div>
            {{ item?.[props.userKey]?.nickname || '游客' }}
            <div class="text-mini">
              {{ item[props.createKey] }}
            </div>
          </div>
          <slot name="right" :comment="props.item" />
        </div>
        <p class="mb-1 text-normal">
          {{ item[props.contentKey] }}
        </p>
      </div>

      <div v-if="!props.isSub && item[subKey]?.length !== item.reply_num" class="mt-1 fit-content text-[#008fe9]">
        <div v-if="item.reply_num > 0 && props.moreApi && (!item[subKey] || item[subKey].length < item.reply_num)" class="flex items-center text-sm" @click="onLoadMore">
          <van-icon class="mr-0.5" name="arrow-down" /> 展开全部评论
        </div>
      </div>
      <div v-if="item[subKey]?.length" class="mt-2">
        <comment-item
          v-for="sub_item in item[subKey]"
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
