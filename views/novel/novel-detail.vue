<script setup lang="ts">
import type { BannerItem, CommentItem, Novel, NovelChapter } from '~/types'

const __ = useNuxtApp()
const route = useRoute()
const isRead = ref<any>()
const activeTab = ref(0)

const { data, loading, execute } = useMyFetch<{ detail: Novel, ads: BannerItem[] }>({
  api: 'api/novel/detail',
})

const {
  listData: dirs,
  execute: geDirs,
  reset: _refresh,
} = useFetchList<NovelChapter>({
  api: 'api/novel/chaptersList',
  params: {
    size: 3,
  },
})

const {
  listData: recommends,
  execute: getRecommends,
  reset: reset_recommends,
  refresh: _refresh_recommends,
} = useFetchList<Novel>({
  api: 'api/novel/recommend',
})

const {
  listData,
  loading: loading_comments,
  isEmpty,
  isEnd,
  execute: _fetch_comments,
  refresh: _refreshComments,
  reset: resetComments,
} = useFetchList<CommentItem>({
  api: '/api/novel/comment_list',
})

function fetch_comments() {
  return _fetch_comments({
    id: route.query.id,
  })
}

function refreshComments() {
  return _refreshComments({
    id: route.query.id,
  })
}

function onPay() {
  dirs.value = dirs.value.map(item => ({
    ...item,
    is_pay: 1,
  }))
}

const { onBeforeComment, reply, commentValue } = useComment()

onBeforeRouteUpdate(async (to) => {
  reset()
  await nextTick()
  const id = to.query.id
  geDirs({ id })
  execute({
    id,
  })
  getRecommends({ novel_id: id })
})

function reset() {
  data.value = {} as any
  isRead.value = undefined
  activeTab.value = 0
  _refresh()
  resetComments()
  reset_recommends()
}

function refresh_novel(id: any) {
  execute({ id })
  geDirs({ id })
}

const refresh = useRefresh()
const { key } = useKeepAlive({
  getKey: () => route.query.id,

  reset,

  deactivated: () => {
    return key.value !== route.query.id
  },

  active: () => {
    const id = route.query.id
    refresh_novel(id)
    getRecommends({ novel_id: id })
    fetch_comments()
  },
  async effect() {
    if (refresh.get('novel-detail', true)) {
      const id = route.query.id
      refresh_novel(id)
    }
  },
})

useListener('cache', (e) => {
  if (e.module === 'like' && e.data.id === data.value.detail?.id) {
    data.value.detail.is_favorite = e.data.is_follow
  }
})

const is_show_all_buy = computed(() => {
  const { type, is_pay } = data.value?.detail ?? {}
  return dirs.value.length > 1 && (type === 2 && is_pay === 0)
})

const router = useRouter()
function on_buy_all() {
  const { id } = route.query
  __.$Emitter.emit('pay', {
    api: NOVEL_BUY,
    params: {
      id,
    },
    onPay: (e: any) => {
      refresh_novel(id)
      const [item] = dirs.value
      router.replace(`/novel/reader?id=${id}&chapter_id=${item.id}&title=${item.name}`)
    },
    coins: data.value.detail.coins,
    type: 'novel',
    title: '购买整部小说',
    _type: 2,
  })
}

function checkRead() {
  const [chapter] = dirs.value

  if (chapter.is_pay === 0) {
    __.$Emitter.emit('pay', {
      api: NOVEL_BUY_CHAPTER,
      params: {
        id: route.query.id,
        chapter_id: chapter.id,
      },
      onPay: (e: any) => {
        refresh.set('novel-detail')

        const isDetail = route.name === 'novel-detail'
        const action = isDetail ? 'push' : 'replace'
        router[action](`/novel/reader?id=${route.query.id}&chapter_id=${chapter.id}&title=${chapter.name}`)
      },
      coins: chapter.coins,
      type: 'novel',
      title: '购买小说章节',
      _type: chapter.type,
    })
  }
  else {
    router.push(`/novel/reader?id=${route.query.id}&chapter_id=${chapter.id}&title=${chapter.name}`)
  }
}
</script>

<template>
  <div
    v-if="key"
    :key="key"
    class="container"
  >
    <div class="scroll-container !overflow-auto">
      <!-- 顶部内容 -->
      <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />
      <div class="px-1">
        <div class="flex">
          <div class="w-[110px]">
            <dx-cover class="aspect-h-14 aspect-w-10" :poster="data.detail?.thumbnail" />
          </div>
          <div class="ml-1.5 flex-1 overflow-hidden text-[13px] text-base11">
            <div class="mb-1 truncate text-2xl text-base13">
              {{ data.detail?.name }}
            </div>
            <dx-status-tip :is-end="data.detail?.is_end === 1" />
            <div class="my-1">
              最后更新：{{ data.detail?.updated_at }}
            </div>
            <div>作者：{{ data.detail?.author }}</div>
            <div class="my-1.5 flex text-base">
              <div class="flex items-center mr-1">
                <van-icon class="mr-0.5" name="eye-o" size="0.58rem" />
                {{ $Utils.formatNumber(data.detail?.view_count) }}
              </div>
              <div class="flex items-center">
                <van-icon class="mr-0.5" name="star-o" size="0.54rem" />
                {{ $Utils.formatNumber(data.detail?.view_count) }}
              </div>
            </div>
          </div>
        </div>

        <div class="mt-1 flex flex-wrap text-sm text-base11">
          <dx-tag v-for="item in data.detail?.tags?.split(',')" symbol="" :text="item" />
        </div>
      </div>
      <!-- tabs -->
      <div class="tabs-container pb-2">
        <dx-tabs
          v-model:active="activeTab"
          title-inactive-color="var(--dx-base11-color)"
          center
          class="text-medium novel-tabs"
          static
        >
          <van-tab title="详情" />
          <!-- 评论 -->
          <van-tab :title="`评论(${$Utils.formatNumber(data.detail?.comment_count) ?? 0})`" />
        </dx-tabs>
        <!-- 详情 -->
        <div v-if="activeTab === 0" class="w-full px-1 ">
          <div class="my-1 text-sm text-base3">
            {{ data.detail?.description }}
          </div>
          <!-- 目录 -->
          <div class="mb-1 flex items-center text-default">
            <span>目录</span>
            <span class="ml-0.5 text-sm text-[#ec9331]">最近更新：第{{ data.detail?.chapter_count }}章</span>
            <div v-if="is_show_all_buy" class="flex-center text-sm text-[#ec9331] ml-auto" @click="on_buy_all">
              <img class="!w-[21px] !h-[19px] mr-0.5" src="~/assets/image-icons/cart.png" alt="">
              整部购买
            </div>
          </div>
          <novel-chapter-item v-for="item in dirs.slice(0, 3)" :item="item" @pay="onPay" />
          <div class="flex justify-center mb-0.5">
            <dx-button
              :to="`/novel/chapter?id=${data.detail?.id}&title=${data.detail?.name}`"
              class="!mt-1 !h-4.5 !border-0"
              round
              color="var(--dx-base2-color)"
            >
              <div class="flex items-center text-base3">
                <nuxt-icon class="mr-0.5 text-3xl text-base6" name="directory" />
                全部章节
              </div>
            </dx-button>
          </div>
          <dx-ads :list="data.ads" class="my-1 flex-shrink-0">
            <template #item="{ item }">
              <div class="aspect-h-2 aspect-w-7">
                <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
              </div>
            </template>
          </dx-ads>
          <!-- 推荐 -->
          <p class="mb-0.5 mt-1.5 text-2xl">
            相关小说
          </p>
          <div class="dx-grid-1 px-0">
            <novel-item
              v-for="cartoon in recommends"
              :key="cartoon.id"
              :item="cartoon"
              replace
            />
          </div>
        </div>
        <div v-else class="comments-container px-1">
          <dx-list
            :loading="loading_comments"
            :pullup="fetch_comments"
            :is-empty="isEmpty"
            :is-end="isEnd"
          >
            <comment-item
              v-for="item in listData"
              :id="route.query.id"
              :key="item.id"
              :item="item"
              more-api="api/novel/comments_reply"
              @comment="onBeforeComment"
            />
          </dx-list>
        </div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div v-show="!loading" class="novel-footer grid grid-cols-2">
      <template v-if="activeTab === 0">
        <div class="flex-center bg-base1">
          <dx-btn-like
            :id="data.detail?.id"
            align="row"
            :use-toast="false"
            :size="0.5"
            :like="data.detail?.is_favorite === 1"
            api="api/novel/favorite"
            icon="star-o"
            active-icon="star"
          >
            <template #default="{ isLike }">
              {{ isLike ? '已收藏' : '收藏' }}
            </template>
          </dx-btn-like>
        </div>

        <dx-button
          class="!h-5 !rounded-none"
          :disabled="dirs.length === 0"
          :round="false"
          @click="checkRead"
        >
          <div class="max-w-[150px] truncate">
            {{ isRead ? `继续阅读${isRead.name}` : '开始阅读' }}
          </div>
        </dx-button>
        <div class="col-span-2" />
      </template>

      <dx-comment-input
        v-else
        ref="commentRef"
        v-model="commentValue"
        v-model:reply="reply"
        class="col-span-2"
        api="api/novel/comment"
        :params="{ comment_id: reply.id, novel_id: route.query.id }"
        @success="refreshComments"
      />
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.tabs-container {
  min-height: calc(100% - var(--van-nav-bar-height));

}

.novel-tabs {
  position: sticky;
  left: 0;
  top: 0px;
  z-index: 1;
  background: var(--dx-container-color);
}

.comments-container {
  height: calc(100% - 160px);
}
</style>
