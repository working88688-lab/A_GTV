<script setup lang="ts">
import type { PostItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: PostItem
    isLink?: boolean
  }>(),
  {
    isLink: true,
  },
)

const __ = useNuxtApp()

const params = ref({
  type: props.item.is_like ? 'unset' : 'set',
  id: props.item.id,
})
function onLike(_item: any) {
  params.value.type = _item.isLike ? 'unset' : 'set'
}

const topcis = computed(() => {
  const { topics, topic_ids } = props.item || {}

  const topic_id_arr = topic_ids.split(',')
  const topics_title_arr = topics.split(',')

  const _topics: Array<{ id: string, name: string }> = []
  const len = topic_id_arr.length
  for (let i = 0; i < len; i++) {
    _topics.push({
      id: topic_id_arr[i],
      name: topics_title_arr[i],
    })
  }
  return _topics
})
</script>

<template>
  <dx-link class="rounded-sm bg-base1 p-1" :to="props.isLink ? `/post/detail?id=${item.id}` : undefined">
    <user-item
      :item="{
            ...item.user,
            thumb: item.user?.thumb_url,
          }"
    >
      <template #desc>
        <span class="text-sm text-[#acacac]">{{ item.created_at || item.updated_at }}</span>
      </template>
      <template #right>
        <dx-btn-follow
          :key="item.user?.uuid"
          :attention="item.user?.is_follow ? 1 : 0"
          :uid="item.user?.uuid"
        >
          <template #default="{ text }">
            <dx-button class="!h-[28px] !w-[60px] !p-0 !text-sm">
              {{ text }}
            </dx-button>
          </template>
        </dx-btn-follow>
      </template>
    </user-item>
    <div class="mb-0.5 line-clamp-2 text-xl">
      {{ item.title }}
    </div>
    <div v-if="item.content" class="mb-0.5 line-clamp-2 text-[#acacac]">
      简介：{{ item.content }}
    </div>
    <div class="mb-1 flex">
      <dx-media-preview
        :images="item.imgs"
        :num="item.photo_num"
        :videos="item.videos"
        :show-mask="true"
      />
    </div>
    <div v-if="topcis.length" class="flex flex-wrap">
      <dx-tag
        v-for="(item, index) in topcis"
        :key="index"
        :to="`/post/topic?id=${item.id}&title=${item.name}`"
        class="post-tag-item mr-0.5 !bg-[#303345]"
        :text="item.name"
        @click.stop
      />
    </div>
    <bottom-action
      class="text-sm text-base3"
      :view-num="item.view_num"
      :comment-num="item.comment_num"
      :item="item"
    >
      <template #like>
        <dx-btn-like
          :id="item.id"
          class="tt_num_item"
          :like="item.is_like"
          :likes="item.like_num"
          :size="0.54"
          :params="params"
          :api="POST_LIKE"
          :use-toast="false"
          align="row"
          @success="onLike"
        />
      </template>
    </bottom-action>
  </dx-link>
</template>

<style lang="postcss" scoped>
@import '@styles/post.css';

.post-tag-item {
  color: #3366ff;
  border-radius: 15px;
}
</style>
