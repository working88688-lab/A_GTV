<script setup lang="ts">
import type { CommentItem, GameDetail, PayType } from '~/types'
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()

const favorite_ref = ref()
const route = useRoute()
const router = useRouter()
const { value: show_buy, open: open_buy } = useBoolean()
const { value: show_share, open: open_share } = useBoolean()

const {
  data: detail,
  loading,
  execute: fetch_data,
} = useMyFetch<GameDetail>({
  api: 'api/porngame/detail',
  success() {
    const { id, name, coins, type, tags, thumb, buy_fake, like_count } = detail.value.detail
    useDb('games', {
      id,
      name,
      coins,
      type,
      tags,
      thumb,
      buy_fake,
      like_count,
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
  api: 'api/porngame/comment_list',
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
    fetch_comments({
      id,
    })
  }
  else {
    router.replace(`/game/detail?id=${item.id}&title=${item.name}`)
  }
}

const pay_type = ref<PayType>(0)
const params_pay_type = computed(() => {
  return pay_type.value === 0 ? 1 : 2
})
function open_popup(type: PayType) {
  if (type === 0 && detail.value.free_num === 0) {
    return router.push('/my/recharge?type=0')
  }

  pay_type.value = type
  if (detail.value.detail.type === 2) {
    return open_share()
  }
  open_buy()
}
function onPay() {
  const id = route.query.id
  fetch_data({
    id,
  })
}

const { copy } = useClipboard({ legacy: true })
function onCopy(_val: string) {
  copy(_val)
  __.$Toast('复制成功')
}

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

const { setNavbarTitle } = useNavbarTitle()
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
    setNavbarTitle(route.query.title as string)
  },
})
// TODO: 游戏收藏状态不是实时更新
</script>

<template>
  <div :key="key" class="container">
    <dx-spin v-show="loading" />
    <div class="scroll-container">
      <dx-list v-if="!loading" :loading="loading_comments" :pullup="pullup" :is-empty="isEmpty" :is-end="isEnd">
        <!-- 内容 -->
        <div class="px-1">
          <dx-swipe :list="detail.detail?.medias" class="my-1 flex-shrink-0">
            <template #item="{ item }">
              <div class="aspect-h-3 aspect-w-7">
                <dx-image fit="fill" :src="item.cover" :alt="item.title" />
              </div>
            </template>
          </dx-swipe>
          <div v-if="!loading" class="mb-1 mt-0.5 text-base13">
            <div class="mb-1 text-default font-medium text-white">
              游戏简介：
            </div>
            <div class="mb-2 whitespace-pre-line" v-html="detail.detail?.intro" />

            <template v-if="detail.detail?.play_intro">
              <div class="mb-1 text-default font-medium text-white">
                游戏玩法：
              </div>
              <div class="whitespace-pre-line" v-html="detail.detail.play_intro" />
            </template>
          </div>

          <div class="relative my-1">
            <div class="text-default">
              游戏下载：
            </div>

            <dx-lock class="mt-1.5" :has-right="detail.detail?.is_pay === 1">
              <template #show>
                <template v-if="detail.detail?.download_url">
                  <div
                    v-for="item in detail.detail.download_url.split(',')"
                    :key="item"
                    class="break-words  mb-1"
                    @click="onCopy(item)"
                  >
                    {{ item }}
                    <span class="text-myellow">（点击复制）</span>
                  </div>
                </template>
                <div
                  v-for="item in detail.detail?.hide_content"
                  v-else
                  :key="item.name"
                  class="break-words  mb-1"
                  @click="onCopy(item.val)"
                >
                  【{{ item.name }}】：{{ item.val }}<span class="text-myellow">（点击复制）</span>
                </div>
              </template>

              <template #hidden>
                <div class="text-myellow">
                  内容已隐藏，解锁后查看
                </div>
              </template>
            </dx-lock>

            <div v-if="detail.detail?.is_pay === 0" class="mt-2">
              <div v-if="detail.detail?.type === 3" class="grid grid-cols-2 gap-1">
                <dx-button :round="false" :disabled="detail.free_num === 0" @click="open_popup(2)">
                  免费解锁（剩余{{ detail.free_num }}次）
                </dx-button>

                <dx-button
                  color="var(--dx-blue-color)"
                  :round="false"
                  @click="open_popup(1)"
                >
                  支付{{ detail.detail?.coins }}金币解锁
                </dx-button>
              </div>
              <dx-button
                v-if="detail.detail?.type === 2"
                class="block"
                block
                :round="false"
                color="var(--dx-blue-color)"
                @click="open_popup(1)"
              >
                开通VIP解锁
              </dx-button>
              <dx-button
                v-if="detail.detail?.type === 1"
                class="block"
                block
                :round="false"
                color="var(--dx-blue-color)"
                @click="open_popup(1)"
              >
                支付{{ detail.detail?.coins }}汤币解锁
              </dx-button>
            </div>
          </div>

          <div class="mb-1.5 mt-2 flex flex-wrap">
            <dx-tag
              v-for="item in detail?.detail?.tags?.split(',').filter(i => i)"
              :key="item"
              class="mr-0.5"
              :to="`/tag?_type=game&tag=${item}&title=${item}`"
              :text="item"
            />
          </div>

          <div class="flex justify-center text-sm text-white">
            <dx-btn-like
              :id="detail?.detail?.id"
              ref="favorite_ref"
              class="mr-4"
              :size="0.56"
              :likes="detail?.detail?.like_count"
              :like="detail?.detail?.is_like === 1"
              api="api/porngame/like"
              :use-toast="false"
            />

            <div class="flex-col-center">
              <nuxt-icon name="lock" class="text-4xl" />
              {{ $Utils.formatNumber(detail?.detail?.buy_fake) }}
            </div>
          </div>
        </div>
        <!-- 广告 -->
        <div class="px-1">
          <dx-ads :list="detail.ads" class="my-1 flex-shrink-0">
            <template #item="{ item }">
              <div class="aspect-h-2 aspect-w-7">
                <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
              </div>
            </template>
          </dx-ads>
        </div>
        <div class="van-hairline--bottom mb-1 pt-1" />
        <div class="dx-grid-2 mb-1.5 gap-1">
          <div v-if="detail.previous" @click="navigateToItem(detail.previous)">
            <dx-cover class="aspect-h-9 aspect-w-16" :poster="detail.previous.thumb">
              <span class="dx-cover-top-left">上一篇</span>
              <span class="dx-cover-bottom-left right-0 line-clamp-2">{{ detail.previous.name }}</span>
            </dx-cover>
          </div>
          <div v-if="detail.next" @click="navigateToItem(detail.next)">
            <dx-cover class="aspect-h-9 aspect-w-16" :poster="detail.next.thumb">
              <span class="dx-cover-top-left">下一篇</span>
              <span class="dx-cover-bottom-left right-0 line-clamp-2">{{ detail.next.name }}</span>
            </dx-cover>
          </div>
        </div>
        <!-- 推荐 -->
        <div class="px-1">
          <h6 class="mb-0.5 text-xl font-medium">
            相关推荐
          </h6>
          <dx-x-list v-if="detail.recommend_list?.length">
            <div class="flex text-base4">
              <div
                v-for="(item, index) in detail.recommend_list"
                :key="index"
                class="mr-1 flex w-[150px] flex-shrink-0 flex-col whitespace-normal rounded-sm bg-base1 last:mr-0"
                @click="navigateToItem(item)"
              >
                <dx-cover class="aspect-h-9 aspect-w-16" :poster="item.thumb">
                  <span class="dx-cover-bottom-left right-0 truncate">{{ item.name }}</span>
                </dx-cover>
              </div>
            </div>
          </dx-x-list>
        </div>

        <!-- 评论 -->
        <div class="mt-2 px-1">
          <h3 class="mb-1 text-xl font-medium">
            评论（{{ detail.detail?.comment_count ?? 0 }}）
          </h3>

          <div class="grid grid-cols-1 gap-1">
            <comment-item
              v-for="item in listData"
              :id="detail.detail?.id"
              :key="item.id"
              :item="item"
              more-api="api/porngame/comments_reply"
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
      api="api/porngame/comment"
      :params="{ comment_id: reply.id, porn_id: route.query.id }"
      @success="() => refresh({ id: route.query.id })"
    >
      <template #right>
        <dx-btn-like
          :id="detail?.detail?.id"
          class="ml-2 mr-1 w-[36px]"
          :size="0.5"
          :like="detail?.detail?.is_favorite === 1"
          api="api/porngame/favorite"
          :use-toast="false"
          icon="star"
          active-icon="star"
          active-color="#ffa909"
        >
          <template #default="{ isLike }">
            <span class="mt-0.5 whitespace-nowrap text-sm">
              {{ isLike ? '已收藏' : '收藏' }}
            </span>
          </template>
        </dx-btn-like>
      </template>
    </dx-comment-input>

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:show="show_buy"
      api="/api/porngame/buy"
      :params="{ id: route.query.id, type: params_pay_type }"
      :coins="detail.detail?.coins"
      :pay-type="pay_type"
      :success-handler="res => res.status === 200"
      :free-num="detail.free_num"
      title="购买下载地址"
      type="porn"
      @pay:success="onPay"
    />
    <!--  分享提示弹框 -->
    <dx-share-popup v-model:show="show_share" type="porn" show-cancel />
  </div>
</template>
