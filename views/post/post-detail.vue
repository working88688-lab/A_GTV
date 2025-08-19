<script setup lang="ts">
import type { CommentItem, PostItem } from '~/types'
import { useClipboard } from '@vueuse/core'

const PAGE_RESOURCE = 'post'

const __ = useNuxtApp()

const route = useRoute()
const router = useRouter()

const {
  data: detail,
  loading,
  execute: fetch_data,
} = useMyFetch<PostItem>({
  api: '/api/community/post_detail',
  success() {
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
  reset,
} = useFetchList<CommentItem>({
  api: '/api/community/post_comments',
})

const {
  data: recommends,
  execute: getRecommends,
} = useMyFetch<PostItem[]>({
  api: '/api/community/detail_recommend',
})

function pullup() {
  return fetch_comments({
    id: route.query.id,
  })
}
const { onBeforeComment, reply, commentValue } = useComment()

function navigateToItem(item: any) {
  if (item.id === Number(route.query.id)) {
    const id = item.id
    fetch_data({
      id,
    })
    refresh({
      id,
    })
  }
  else {
    router.replace(`/post/detail?id=${item.id}`)
  }
}

function onPay() {
  const id = route.query.id
  fetch_data({
    id,
  })
}

function check_pay() {
  __.$Emitter.emit('pay', {
    api: '/api/community/unlock',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: detail.value?.unlock_coins,
    type: PAGE_RESOURCE,
    title: '解锁帖子',
    isAw: detail.value?.is_aw,
    _type: detail.value?.type,
  })
}

function onFavorite({ isLike }: { isLike: boolean }) {
  detail.value.is_like = isLike
}

const mask_config = computed(() => {
  const { type: pay_type, is_pay, coins } = detail.value || {}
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
  reset()
  const id = to.query.id
  fetch_data({
    id,
  })
  refresh({
    id,
  })
  getRecommends({
    id,
  })
})

const { key } = useKeepAlive({
  reset: () => {
    // @ts-ignore
    detail.value = {}
    reset()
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
    getRecommends({
      id,
    })
  },
})

const topcis = computed(() => {
  const { topics, topic_ids } = detail.value || {}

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

const { copy } = useClipboard({ legacy: true })
function onCopy(_val: string) {
  copy(_val)
  __.$Toast('复制成功')
}
</script>

<template>
  <div v-if="key" :key="key" class="container">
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
            thumb: detail.user?.thumb_url,
          }"
        >
          <template #desc>
            <span class="text-sm text-[#acacac]">{{ detail.created_at || detail.updated_at }}</span>
          </template>
          <template #right>
            <dx-btn-follow
              :key="detail.user?.uuid"
              :attention="detail.user?.is_follow ? 1 : 0"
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
            :images="detail?.imgs ?? []"
            :num="detail?.photo_num ?? []"
            :videos="detail?.videos ?? []"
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
              支付{{ detail?.unlock_coins }}汤币解锁{{ detail?.p_type === 2 ? '联系方式' : '原创帖子' }}
            </dx-button>
          </div>

          <!-- 商城联系方式 -->
          <div v-if="detail.p_type === 2 && detail.contact && detail.is_pay === 1" class="my-1.5 text-xl">
            <div @click="onCopy(detail.contact)">
              联系方式：<span class="text-myellow">{{ detail.contact }}(点击复制)</span>
            </div>
            <div />
          </div>
          <!-- 标签 -->
          <div v-if="topcis.length" class="flex flex-wrap">
            <dx-tag
              v-for="item in topcis"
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
              :id="detail?.id"
              align="row"
              :likes="detail?.like_num"
              :like="detail.is_like"
              :api="POST_LIKE"
              :use-toast="false"
              :params="{
                type: detail.is_like ? 'unset' : 'set',
              }"
              @success="onFavorite"
            >
              <template #icon="{ isLike }">
                <nuxt-icon
                  :class="{
                    'text-primary': isLike,
                  }"
                  class="mr-[2px] text-3xl"
                  :name="isLike ? 'heart' : 'heart-line'"
                />
              </template>
            </dx-btn-like>

            <div class="flex items-center">
              <van-icon name="chat-o" size="0.58rem" class="mr-[2px]" />
              {{ $Utils.formatNumber(detail?.comment_num) }}
            </div>

            <dx-link to="/share/index" class="flex items-center">
              <van-icon name="share-o" class="mr-[2px]" size="0.6rem" />
              分享
            </dx-link>
          </div>
        </div>

        <div class="van-hairline--bottom mb-1 pt-1" />

        <!-- 相关推荐 -->
        <template v-if="recommends?.length">
          <h6 class="mb-1 text-xl font-medium">
            相关推荐
          </h6>
          <dx-x-list v-if="recommends?.length" :key="recommends?.length">
            <div class="flex text-[#e6e6e6]">
              <div
                v-for="(item, index) in recommends"
                :key="index"
                class="relative mr-1 flex w-[162px] h-[86px] flex-shrink-0 flex-col whitespace-normal rounded-sm bg-base1 last:mr-0"
                @click="navigateToItem(item)"
              >
                <div class="w-full h-full dx-mask">
                  <dx-image :src="item.imgs[0]?.media_url ?? item.videos[0]?.cover" />
                </div>
                <div class="absolute left-0 right-0 top-0 bottom-0 text-mini flex-center">
                  <div class="px-0.5 w-full text-center">
                    <div class="truncate text-white text-xl">
                      {{ item.title }}
                    </div>
                    <div class="line-clamp-2">
                      {{ item.content }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </dx-x-list>
        </template>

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
              more-api="api/community/reply_comment"
              comment-key="cid"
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
      api="api/community/comment"
      :params="{ cid: reply.id, post_id: route.query.id }"
      content-key="comment"
      @success="() => refresh({ id: route.query.id })"
    >
      <template #right>
        <dx-btn-like
          :id="detail?.id"
          :like="detail.is_favorite"
          api="api/community/favorite"
          icon="star"
          active-icon="star"
          :use-toast="false"
          :size="0.5"
          class="ml-1 w-[36px] whitespace-nowrap text-sm"
          active-color="#ffa909"
        >
          <template #default="{ isLike }">
            {{ isLike ? '已收藏' : '收藏' }}
          </template>
        </dx-btn-like>
      </template>
    </dx-comment-input>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/post.css';
</style>
