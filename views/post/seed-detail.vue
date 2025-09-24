<script setup lang="ts">
import type { CommentItem, SeedDetail } from '@types'
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const route = useRoute()

const { copy } = useClipboard({ legacy: true })
function onCopy(_val: string) {
  copy(_val)
  __.$Toast('复制成功')
}
const {
  data: detailsData,
  loading,
  execute: getPostDetailData,
  result,
} = useGtvFetch<SeedDetail>({
  api: 'api/seed/detail',
  fields: 'data',

})
const { listData, execute: get_comments, isEmpty, isEnd, refresh, reset } = useFetchGtvList<CommentItem>({
  api: 'api/seed/post_comments',
})
const { onBeforeComment, reply, commentValue } = useComment()

function beforePay() {
  __.$Emitter.emit('pay', {
    api: 'api/seed/buy',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: detailsData.value.coins,
    type: 'seed',
    title: '购买种子',
    _type: detailsData.value.type,
  })
}

async function onPay() {
  try {
    const id = route.query.id
    getPostDetailData({
      id,
    })
  }
  catch (error) {
  }
}

function get_comments_api() {
  const id = route.query.id
  return get_comments({
    id,
  })
}

const { key } = useKeepAlive({
  active() {
    const id = route.query.id
    getPostDetailData({
      id,
    })
    get_comments({ id })
  },
  reset() {
    reset()
    // @ts-ignore
    detailsData.value = {}
  },
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div class="scroll-container">
      <dx-list :loading="loading" :is-ready="!loading">
        <div class="content-layout">
          <dx-ads class="mb-1 px-1" :items="result?.data?.ads ?? []" />
          <p class="px-1 text-default mb-0.5">
            {{ detailsData?.title }}
          </p>
          <div class="flex text-mgray px-1 van-hairline--bottom text-sm pb-1 mb-2">
            <span>{{ detailsData?.created_at }}</span>
            <span class="ml-auto">{{ $Utils.formatNumber(detailsData.view_num) }}浏览量</span>
          </div>
          <div class="px-1">
            <dx-media-preview
              :key="detailsData?.id"
              class="my-1"
              :images="detailsData?.medias?.filter(item => item.type === 1)"
              :num="detailsData?.photo_num"
              :videos="detailsData?.medias?.filter(item => item.type === 2)"
              :show-mask="false"
            >
              <template #cover />
            </dx-media-preview>

            <div v-if="detailsData.content" class="whitespace-nowrap mb-2 rounded-sm break-words mt-1 bg-white p-1" v-html="detailsData.content" />

            <template v-if="detailsData.is_pay === 0">
              <dx-button v-if="detailsData.type === 1" block @click="beforePay">
                开通VIP获取种子下载链接
              </dx-button>

              <dx-button
                v-if="detailsData.type === 2"
                linear
                block
                @click="beforePay"
              >
                支付{{ detailsData.coins }}金币获取种子下载链接
              </dx-button>
            </template>
            <div v-else>
              <template v-if="detailsData.link">
                <div class="bg-white rounded-sm p-1 flex items-center">
                  <span class="text-normal font-medium flex-shrink-0">
                    网盘地址：
                  </span>
                  <div class="mr-1 truncate text-sm text-mgray">
                    {{ detailsData.link }}
                  </div> <dx-button class="!ml-auto min-w-6 !h-[28px] flex-shrink-0" size="tiny" @click="onCopy(detailsData.link)">
                    <span class="text-sm">复制</span>
                  </dx-button>
                </div>
                <div v-if="detailsData.extract_code" class="bg-white rounded-sm p-1 flex my-1 items-center">
                  <span class="text-normal font-medium flex-shrink-0">
                    提取密码：
                  </span>
                  <div class="mr-1 truncate text-sm text-mgray">
                    {{ detailsData.extract_code }}
                  </div> <dx-button class="!ml-auto min-w-6 !h-[28px] flex-shrink-0" size="tiny" @click="onCopy(detailsData.extract_code)">
                    <span class="text-sm">复制</span>
                  </dx-button>
                </div>
                <div v-if="detailsData.secret" class="bg-white rounded-sm p-1 flex my-1 items-center">
                  <span class="text-normal font-medium flex-shrink-0">
                    解压密码：
                  </span>
                  <div class="mr-1 truncate text-sm text-mgray">
                    {{ detailsData.secret }}
                  </div> <dx-button class="!ml-auto min-w-6 !h-[28px] flex-shrink-0" size="tiny" @click="onCopy(detailsData.secret)">
                    <span class="text-sm">复制</span>
                  </dx-button>
                </div>
              </template>
            </div>
            <div class="all-comment-layout mt-2">
              <p class="all-comment-layout-title mb-1">
                全部评论（{{ detailsData?.comment_num ?? 0 }}）
              </p>
              <div class="scroll-container">
                <dx-list :pullup="get_comments_api" :is-empty="isEmpty" :is-end="isEnd">
                  <div class="dx-list">
                    <comment-item
                      v-for="(item) in listData"
                      :id="Number(route.query.id)"
                      :key="item.id"
                      :item="item"
                      like-api="seed/like"
                      @comment="onBeforeComment"
                    >
                      <template #right="{ comment }">
                        <dx-btn-like
                          :id="comment.id"
                          class="ml-auto"
                          :like="comment.is_like === 1"
                          api="seed/like"
                          :likes="comment.like_num"
                          icon="good-job-o"
                          active-icon="good-job"
                          :params="{
                            type: 'comment',
                          }"
                          :use-toast="false"
                          active-color="#f7931d"
                        />
                      </template>
                    </comment-item>
                  </div>
                </dx-list>
              </div>
            </div>
          </div>
        </div>
      </dx-list>
    </div>
    <dx-comment-input
      v-show="!loading"
      ref="commentRef"
      v-model="commentValue"
      v-model:reply="reply"
      class="whitespace-nowrap text-tiny"
      api="seed/comment"
      :params="{ comment_id: reply.id, seed_id: route.query.id }"
      @success="() => refresh({ id: route.query.id })"
    >
      <template #right>
        <dx-btn-like
          :id="route.query.id"
          class="ml-1"
          size="0.5rem"
          align="row"
          :params="{
            type: 'post',
          }"
          :like="detailsData?.is_like === 1"
          api="seed/like"
          :use-toast="false"
          icon="like-o"
          active-icon="like"
          active-color="#ff416a"
        >
          <template #default>
            <span>
              点赞
            </span>
          </template>
        </dx-btn-like>
        <dx-btn-like
          :id="route.query.id"
          class="ml-1"
          align="row"
          :like="detailsData?.is_favorite === 1"
          api="seed/favorite"
          :use-toast="false"
          size="0.5rem"
          icon="star-o"
          active-icon="star"
          active-color="#f89d07"
        >
          <template #default>
            <span>
              收藏
            </span>
          </template>
        </dx-btn-like>
      </template>
    </dx-comment-input>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/post-detail.css';
</style>
