<script setup lang="ts">
import type { PostItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: PostItem
    isLink?: boolean
    bgClass?:string,
    status?: 'release' | 'refuse' | 'verify'
  }>(),
  {
    isLink: true,
    bgClass: 'bg-base1'
  },
)
const __ = useNuxtApp()
const statusMap = {
  release: {
    text: '',
    color: ''
  },
  refuse: {
    text: '未通过',
    color: '#ff3629'
  },
  verify: {
    text: '待审核',
    color: '#ff7300'
  }
}
const mediaObj = computed<{imgs:[],videos:[]}>(() => {
  return props.item?.medias.reduce((all,cur) => {
    if(cur.type === 1) {
      all.imgs.push(cur)
    } else {
      all.videos.push(cur)
    }
    return all
  },{imgs:[],videos:[]})
})
const params = ref({
  type: props.item.is_follow === 1 ? 'unset' : 'set',
  id: props.item.id,
})
function onLike(_item: any) {
  params.value.type = _item.isLike ? 'unset' : 'set'
}

</script>

<template>
  <dx-link class="rounded-sm p-1" :class="bgClass" :to="isLink ? `/post/detail?id=${item.id}` : undefined">
    <div v-if="status" class="flex items-center justify-between py-1">
      <span class="text-sm text-base6">{{ item.created_at || item.updated_at }}</span>
      <span :style="{color: statusMap[status].color}">{{statusMap[status].text}}</span>
    </div>
    <user-item
      v-else
      :item="{
        ...item.user,
        thumb: item.user?.avatar_url,
      }"
    >
      <template #desc>
        <span class="text-sm text-[#acacac]">{{ item.created_at || item.updated_at }}</span>
      </template>
      <template #right>
        <dx-btn-follow
          :key="item?.user?.uuid"
          :attention="item?.user?.is_attention"
          :uid="item?.user?.uuid"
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
        :images="mediaObj.imgs"
        :num="item.photo_num || item.video_num"
        :videos="mediaObj.videos"
        :show-mask="true"
      />
    </div>
    <div v-if="item.topic" class="flex flex-wrap">
      <dx-tag
        :key="item?.topic.id"
        :to="`/post/topic?id=${item?.topic.id}&title=${item?.topic.name}`"
        class="post-tag-item mr-0.5 !bg-[#303345]"
        :text="item?.topic.name"
        @click.stop
      />
    </div>
    <bottom-action
      v-if="isLink"
      class="text-sm text-base3"
      :view-num="item.view_num"
      :comment-num="item.comment_num"
      :item="item"
    >
      <template #like>
        <dx-btn-like
          :id="item.id"
          class="tt_num_item"
          :like="item.is_follow === 1"
          :likes="item.like_num"
          :size="0.54"
          :params="params"
          api="/api/community/like_post"
          :use-toast="false"
          align="row"
          @success="onLike"
        />
      </template>
    </bottom-action>
    <div class="w-full h-[1px] mt-3 bg-[#383a47]"></div>
  </dx-link>
</template>

<style lang="postcss" scoped>
@import '@styles/post.css';
</style>
