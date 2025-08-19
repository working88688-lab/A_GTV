<script setup lang="ts">
import type { CommentItem, ScandalousDetail } from '~/types'

const PAGE_RESOURCE = 'contents'

const __ = useNuxtApp()

const favorite_ref = ref()
const route = useRoute()
const router = useRouter()

const {
  data: detail,
  loading,
  execute: fetch_data,
} = useMyFetch<ScandalousDetail>({
  api: '/api/contents/detail_content',
  success() {
    const { category, txt, author, ...rest } = detail.value.cur
    useDb('scandalous', {
      ...rest,
      author: toRaw(author),
      category: toRaw(category),
    })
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
  api: 'api/contents/list_comments',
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
    router.replace(`/scandalous/detail?id=${item.id}`)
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
    api: 'api/contents/buy',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: detail.value.cur?.coins,
    type: PAGE_RESOURCE,
    title: '购买黑料',
    _type: detail.value.cur.type,
    successHandler: (res) => {
      return res.status === 200
    },
  })
}

const mask_config = computed(() => {
  const { type: pay_type, is_pay, coins } = detail.value.cur || {}
  return get_permission({
    pay_type,
    resource_type: PAGE_RESOURCE,
    is_vip: __.$Store.user.u.vip,
    is_pay,
    coins,
  })
})

onBeforeRouteUpdate((to) => {
  // @ts-ignore
  detail.value = {}
  reset()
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
    commentValue.value = ''
    // @ts-ignore
    detail.value = {}
    reset()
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
</script>

<template>
  <div :key="key" class="container">
    <dx-spin v-show="loading" />
    <div class="scroll-container">
      <dx-list v-if="!loading" :loading="loading_comments" :pullup="pullup" :is-empty="isEmpty" :is-end="isEnd">
        <!-- 内容 -->
        <div class="px-1">
          <h1 class="text-2xl font-medium">
            {{ detail?.cur?.title }}
          </h1>
          <div v-if="!loading" class="mb-1 mt-0.5 text-sm text-base3 van-hairline--bottom pb-1">
            {{ detail?.cur?.author?.nickname }} · {{ detail?.cur?.created_at }} ·
            {{ detail?.cur?.category?.map(item => item.name).join('·') }}
          </div>
          <dx-ads :list="detail.top_banner" class="my-1 flex-shrink-0">
            <template #item="{ item }">
              <div class="aspect-h-2 aspect-w-7">
                <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
              </div>
            </template>
          </dx-ads>

          <div class="text-[#bfbfbf]">
            <html-to-vue
              v-if="detail?.cur?.txt"
              v-bind="mask_config"
              :html-string="detail?.cur?.txt"
              @click="check_pay"
            />
          </div>

          <div v-if=" detail?.cur?.tags" class="mt-1 flex flex-wrap">
            <dx-tag
              v-for="item in detail.cur.tags.split(',')"
              :key="item"
              :to="`/tag?_type=scandalous&tag=${item}&title=${item}`"
              class="mr-0.5"
              :text="item"
            />
          </div>

          <div class="flex justify-between text-sm text-base3 mt-1">
            <div class="flex items-center">
              <van-icon class="mr-[2px]" name="eye-o" size="0.6rem" />
              {{ $Utils.formatNumber(detail?.cur?.view_num) }}
            </div>

            <dx-btn-like
              :id="detail?.cur?.id"
              ref="favorite_ref"
              align="row"
              :likes="detail?.cur?.like_num"
              :like="detail?.cur?.is_like === 1"
              api="api/contents/like"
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

            <dx-btn-like
              :id="detail?.cur?.id"
              ref="favorite_ref"
              align="row"
              :size="0.58"
              :likes="detail?.cur?.favorite_num"
              :like="detail?.cur?.is_favorite === 1"
              api="api/contents/favorite"
              active-color="#ffa909"
              icon="star-o"
              active-icon="star"
            />

            <dx-link to="/share/index" class="flex items-center">
              <nuxt-icon name="share-link" class="mr-[2px] text-4xl" />
              分享
            </dx-link>
          </div>
        </div>

        <div class="van-hairline--bottom mb-1 pt-1" />

        <!-- 推荐 -->
        <div v-if="detail.recommends?.length" class="px-1">
          <h6 class="mb-1 text-xl font-medium">
            相关推荐
          </h6>
          <dx-x-list>
            <div class="flex text-base4">
              <div
                v-for="(item, index) in detail.recommends"
                :key="index"
                class="mr-1 flex w-[162px] flex-shrink-0 flex-col whitespace-normal rounded-sm bg-base1 p-1 last:mr-0"
                @click="navigateToItem(item)"
              >
                <div class="w-full">
                  <div class="aspect-h-5 aspect-w-16">
                    <dx-image :src="item.thumb" />
                  </div>
                </div>
                <div class="mt-0.5 line-clamp-2 text-mini">
                  {{ item.title }}
                </div>
              </div>
            </div>
          </dx-x-list>

          <dx-ads :list="detail.bot_banner" class="my-1 flex-shrink-0">
            <template #item="{ item }">
              <div class="aspect-h-2 aspect-w-7">
                <dx-image fil="fill" :src="item.img_url" :alt="item.title" />
              </div>
            </template>
          </dx-ads>
        </div>

        <!-- 评论 -->
        <div class="mt-2 px-1">
          <h3 class="mb-1 text-xl font-medium">
            评论（{{ detail.cur?.comment_num ?? 0 }}）
          </h3>

          <div class="grid grid-cols-1 gap-1">
            <comment-item
              v-for="item in listData"
              :id="detail.cur?.id"
              :key="item.id"
              :item="item"
              more-api="api/contents/list_reply_comments"
              @comment="onBeforeComment"
            />
          </div>
        </div>
      </dx-list>
    </div>
    <dx-comment-input
      v-show="!loading"
      ref="commentRef"
      v-model="commentValue"
      v-model:reply="reply"
      api="api/contents/create_comment"
      :params="{ comment_id: reply.id, cid: route.query.id }"
    />
  </div>
</template>
