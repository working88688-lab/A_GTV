<script setup lang="ts">
import type { CommentItem, PostItem } from '~/types'
import { useClipboard } from '@vueuse/core'
import {useGtvFetch} from "~/composables/use-fetch";

const PAGE_RESOURCE = 'post'

const __ = useNuxtApp()

const route = useRoute()
const detail = ref<PostItem>({} as PostItem)

const mediaObj = computed<{imgs:[],videos:[]}>(() => {
  return detail.value?.medias.reduce((all,cur) => {
    if(cur.type === 1) {
      all.imgs.push(cur)
    } else {
      all.videos.push(cur)
    }
    return all
  },{imgs:[],videos:[]})
})

const {
  data,
  loading,
  execute: fetch_data,
} = useGtvFetch<{ads: any[], data: PostItem}>({
  api: '/api/community/post_detail_by_id',
  success() {
    detail.value = data.value.data
    useDb('posts', toRaw(detail.value))
  },
})

const {
  listData,
  loading: loading_comments,
  isEmpty,
  isEnd,
  execute: fetch_comments,
  refresh,
} = useFetchGtvList<CommentItem>({
  api: '/api/community/list_commentsnew',
})


function pullup() {
  return fetch_comments({
    id: route.query.id,
  })
}
const { onBeforeComment, reply, commentValue } = useComment()

function onPay() {
  const id = route.query.id
  fetch_data({
    id,
  })
}

function check_pay() {
  __.$Emitter.emit('pay', {
    api: '/api/community/unlock_post',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: detail.value?.price,
    type: PAGE_RESOURCE,
    title: '解锁帖子',
    isAw: detail.value?.is_aw,
    _type: detail.value?.type,
  })
}

const params = ref({
  type: detail.value.is_follow === 1 ? 'unset' : 'set',
  id: detail.value.id,
})
function onLike(_item: any) {
  params.value.type = detail.value.is_follow ? 'unset' : 'set'
}

const mask_config = computed(() => {
  const { type: pay_type, is_pay, price: coins } = detail.value || {}
  return get_permission({
    pay_type,
    is_vip: __.$Store.user.u.vip,
    is_pay,
    coins,
  })
})

onBeforeRouteUpdate((to) => {
  // @ts-ignore
  detail.value = {}
  // @ts-ignore
  recommends.value = {}
  const id = to.query.id
  fetch_data({
    id,
  })
  refresh({
    id,
  })
})

const { key } = useKeepAlive({
  reset: () => {
    // @ts-ignore
    detail.value = {}
    commentValue.value = ''
  },

  active() {
    const id = route.query.id
    fetch_data({
      id,
    })
    refresh({
      id,
    })
  },
})

function onLoadComment(_item: any) {
  listData.value = listData.value.map((item) => {
    if (item.id === _item.id) {
      return {
        ...item,
        comments: _item.items,
      }
    }

    return item
  })
}
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-ads :list="data?.ads" />
    <dx-spin v-show="loading" />
    <div class="scroll-container px-1">
      <dx-list
        v-if="!loading"
        :loading="loading_comments"
        :pullup="pullup"
        :is-empty="isEmpty"
        :is-end="isEnd"
      >
        <div class="mb-0.5 text-xl">
          <span v-if="detail.is_best" class="is-essence text-mini">精华</span>
          <span v-if="detail.set_top" class="is-top text-mini">置顶</span>
          {{ detail.title }}
        </div>
        <user-item
          :item="{
            ...detail.user,
            thumb: detail.user?.avatar_url,
          }"
        >
          <template #desc>
            <span class="text-sm text-[#acacac]">{{ detail.created_at || detail.updated_at }}</span>
          </template>
          <template #right>
            <dx-btn-follow
              :key="detail.user?.uuid"
              :attention="detail.user?.is_attention"
              :uid="detail.user?.uuid"
            >
              <template #default="{ text, follow }">
                <dx-button class="!h-[28px] !w-[60px] !p-0 !text-sm">
                  <span v-if="!follow">+</span>
                  {{ text }}
                </dx-button>
              </template>
            </dx-btn-follow>
          </template>
        </user-item>

        <!-- 内容 -->
        <div class="mt-1">
          <div class="mb-1 text-[#acacac]">
            {{ detail.content }}
          </div>

          <!-- 权限预览 -->
          <dx-media-preview
            class="mb-1.5"
            :images="mediaObj.imgs"
            :num="detail.photo_num || detail.video_num"
            :videos="mediaObj.videos"
            v-bind="mask_config"
          />
          <div v-if="detail.is_pay === 0" class="mb-1.5 grid grid-cols-1">
            <dx-button v-if="detail?.type === 1" @click="check_pay">
              开通VIP解锁完整帖子
            </dx-button>

            <dx-button
              v-else-if="detail?.type === 2"
              @click="check_pay"
            >
              支付{{ detail?.price }}金币解锁原创帖子
            </dx-button>
          </div>

          <!-- 标签 -->
          <div v-if="detail?.topic && detail?.topic.length" class="flex flex-wrap">
            <dx-tag
              v-for="item in detail?.topic"
              :key="item.id"
              :to="`/post/topic?id=${item.id}&title=${item.name}`"
              class="mr-0.5"
              :text="item.name"
            />
          </div>

          <!-- 统计栏 -->
          <div class="flex justify-between text-sm text-base3">
            <div class="flex items-center">
              <van-icon class="mr-[2px]" name="eye-o" size="0.6rem" />
              {{ $Utils.formatNumber(detail?.view_num) }}
            </div>
            <dx-btn-like
              :id="detail.id"
              class="tt_num_item"
              :like="detail.is_follow === 1"
              :likes="detail.like_num"
              :size="0.54"
              :params="params"
              api="/api/community/like_post"
              :use-toast="false"
              align="row"
              @success="onLike"
            />
<!--            <dx-btn-like-->
<!--              :id="detail?.id"-->
<!--              :like="detail.is_favorite"-->
<!--              api="api/community/favorite"-->
<!--              icon="star"-->
<!--              active-icon="star"-->
<!--              :use-toast="false"-->
<!--              :size="0.5"-->
<!--              class="ml-1 w-[36px] whitespace-nowrap text-sm"-->
<!--              active-color="#FFB800"-->
<!--            >-->
<!--              <template #default="{ isLike }">-->
<!--                <nuxt-icon-->
<!--                  :class="{-->
<!--                    'text-myellow': isLike,-->
<!--                  }"-->
<!--                  class="mr-[2px] text-3xl"-->
<!--                  :name="isLike ? 'start' : 'start-o'"-->
<!--                />-->
<!--              </template>-->
<!--            </dx-btn-like>-->
<!--            <div class="flex items-center">-->
<!--              <van-icon name="chat-o" size="0.58rem" class="mr-[2px]" />-->
<!--              {{ $Utils.formatNumber(detail?.comment_num) }}-->
<!--            </div>-->

            <dx-link to="/share/index" class="flex items-center">
              <van-icon name="share-o" class="mr-[2px]" size="0.6rem" />
              分享
            </dx-link>
          </div>
        </div>

        <div class="van-hairline--bottom mb-1 pt-1" />

        <!-- 评论 -->
        <div class="mt-2">
          <h3 class="mb-1 text-xl font-medium">
            评论（{{ detail?.comment_num ?? 0 }}）
          </h3>

          <div class="grid grid-cols-1 gap-1">
            <comment-item
              v-for="item in listData"
              :id="detail?.id"
              :key="item.id"
              :item="item"
              user-key="member"
              create-key="created_at"
              more-api="/api/community/list_commentsnew"
              comment-key="id"
              @comment="onBeforeComment"
              @load-more="onLoadComment"
            >
              <template #right="{ comment }">
                <dx-btn-like
                  :id="comment.id"
                  :like="comment.is_like"
                  api="api/community/like_comment"
                  :likes="comment.like_num"
                  icon="good-job-o"
                  active-icon="good-job"
                  align="row"
                  with-type
                  :params="{
                    commentId: comment.id,
                  }"
                  :use-toast="false"
                />
              </template>
            </comment-item>
          </div>
        </div>
      </dx-list>
    </div>
    <!-- 评论 -->
    <dx-comment-input
      v-show="!loading"
      ref="commentRef"
      v-model="commentValue"
      v-model:reply="reply"
      user-key="member"
      api="/api/community/commentnew"
      :params="{ comment_id: reply.id, post_id: route.query.id }"
      content-key="comment"
      @success="() => refresh({ id: route.query.id })"
    >
    </dx-comment-input>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/post.css';
</style>
