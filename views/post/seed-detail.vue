<script setup lang="ts">
import type { CommentItem, SeedDetail } from '@types'
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const route = useRoute()
const { u: user } = useUserStore()
const imagePreivewVisible = ref(false)
const startPosition = ref(1)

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
} = useMyFetch<SeedDetail>({
  api: 'api/seed/detail',
  fields: 'data',
  success() {
    useDb('seed', toRaw(detailsData.value))
  },
})
const { listData, execute: get_comments, isEmpty, isEnd, refresh, reset } = useFetchList<CommentItem>({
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
const images = computed(() => detailsData.value?.medias?.filter(item => item.type === 1).map(it => it.media_url_full))
function imagePreview(index: number) {
  startPosition.value = index
  imagePreivewVisible.value = true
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
          <dx-ads class="mb-1 px-2.2" :list="result?.data?.ads ?? []" />
          <p class="px-2.2 text-2xl mb-0.5">
            {{ detailsData?.title }}
          </p>
          <div class="flex items-center justify-between px-2.2 van-hairline--bottom border-[#444444] text-sm pb-1 mb-2.1">
            <span>{{ $Utils.formatNumber(detailsData.view_num) }}浏览量</span>
            <span>发布时间 : {{ detailsData?.created_at }}</span>
          </div>
          <p class="text-sm text-[#eeeeee] mb-1 px-2.2">
            {{ detailsData?.title }}
          </p>
          <div class="px-2.2">
            <dx-media-preview
              :key="detailsData?.id"
              class="mb-2.1"
              :images="detailsData?.medias?.filter(item => item.type === 1)"
              :num="detailsData?.photo_num"
              :videos="detailsData?.medias?.filter(item => item.type === 2)"
              :show-mask="false"
              @preview="imagePreview"
            >
              <template #cover />
            </dx-media-preview>

            <div v-if="detailsData?.content" class="whitespace-nowrap mb-2 rounded-sm break-words mt-1 bg-white p-1" v-html="detailsData.content" />

            <div v-if="detailsData.is_pay === 0" class="px-[14.5px] btn-box">
              <dx-button
                v-if="detailsData.type === 1"
                block
                round
                @click="beforePay"
              >
                开通VIP获取种子下载链接
              </dx-button>

              <dx-button
                v-if="detailsData.type === 2"
                linear
                block
                round
                @click="beforePay"
              >
                支付{{ detailsData.coins }}金币获取种子下载链接
              </dx-button>
            </div>
            <div v-else>
              <template v-if="detailsData.link">
                <div class="bg-white rounded-sm p-1 flex items-center text-mgray">
                  <span class="text-normal font-medium flex-shrink-0">
                    网盘地址：
                  </span>
                  <div class="mr-1 truncate text-sm">
                    {{ detailsData.link }}
                  </div> <dx-button class="!ml-auto min-w-6 !h-[28px] flex-shrink-0" size="tiny" @click="onCopy(detailsData.link)">
                    <span class="text-sm">复制</span>
                  </dx-button>
                </div>
                <div v-if="detailsData.extract_code" class="bg-white rounded-sm p-1 flex my-1 items-center text-mgray">
                  <span class="text-normal font-medium flex-shrink-0">
                    提取密码：
                  </span>
                  <div class="mr-1 truncate text-sm">
                    {{ detailsData.extract_code }}
                  </div> <dx-button class="!ml-auto min-w-6 !h-[28px] flex-shrink-0" size="tiny" @click="onCopy(detailsData.extract_code)">
                    <span class="text-sm">复制</span>
                  </dx-button>
                </div>
                <div v-if="detailsData.secret" class="bg-white rounded-sm p-1 flex my-1 items-center text-mgray">
                  <span class="text-normal font-medium flex-shrink-0">
                    解压密码：
                  </span>
                  <div class="mr-1 truncate text-sm">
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
                      like-api="api/seed/like"
                      create-key="created_at"
                      avatar-key="avatar_url"
                      @comment="onBeforeComment"
                    >
                      <template #right="{ comment }">
                        <dx-btn-like
                          :id="comment.id"
                          class="ml-auto"
                          :like="comment.is_like === 1"
                          api="seed/like"
                          :likes="comment.like_num"
                          icon="heart-line"
                          active-icon="heart"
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
      class="whitespace-nowrap text-tiny h-[70px]"
      api="api/seed/comment"
      :params="{ comment_id: reply.id, seed_id: route.query.id }"
      @success="() => refresh({ id: route.query.id })"
    >
      <template #left>
        <dx-image class="!size-[32px]" round :src="user.avatar_url" />
      </template>
    </dx-comment-input>
    <!-- 图片预览 -->
    <van-image-preview
      v-model:show="imagePreivewVisible"
      :images="images"
      :closeable="true"
      :start-position="startPosition"
      class-name="van-popup--bottom"
    >
      <template #image="{ src }">
        <dx-image :src="src" />
      </template>
    </van-image-preview>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/post-detail.css';

.container {

  :deep(.van-image-preview) {

    .van-image-preview__index {
      bottom: var(--van-padding-md);
      top: auto;
    }

    .van-image-preview__close-icon {
      color: #fff;
    }
  }
}

.btn-box {
  :deep(.van-button) {
    background-color: transparent;
    background-image: linear-gradient(98deg, #ffe391 0%, #ff9500 100%);
    border: none;

    .van-button__text {
      color: #333;
      font-size: 17px;
      font-weight: 500;
    }
  }
}
</style>
