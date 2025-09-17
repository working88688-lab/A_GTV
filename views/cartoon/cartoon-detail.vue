<script setup lang="ts">
import type { CartoonChapter, CartoonData } from '~/types'
// import 'vant/es/checkbox/style';

const __ = useNuxtApp()
const route = useRoute()

const sid = ref()
const isRead = ref<any>()
const buy_episode = ref()

const viewed_episodes = ref<number[]>([])

const { value: showShare, open: open_share, close: close_share } = useBoolean()
const { value: showBuy, open: open_Buy, close: close_Buy } = useBoolean()

useNavbarTitle()

const { data, loading, execute } = useMyFetch<CartoonData>({
  api: 'api/book/detail',
  success() {
    const { id, is_free, thumb, title } = data.value.detail
    useDb('comics', {
      id,
      is_free,
      thumb,
      title,
    })
  },
})

const {
  listData,
  reset: _refresh,
  loading: loadingDirs,
  refresh: refreshRecommends,
} = useFetchList<CartoonChapter>({
  api: 'api/book/list_episode',
  params: {
    sort: 'asc',
  },
})

let buy_resolver: any
async function handleBuyAction(_item: CartoonChapter, _resolve?: any) {
  buy_resolver = _resolve

  buy_episode.value = {
    ..._item,
  }
  open_Buy()
}

const router = useRouter()
function handleFreeAction(_item: CartoonChapter, _resolve?: any) {
  _resolve?.()

  router.push(`/cartoon/reader?id=${route.query.id}&sid=${_item.episode}&title=${data.value?.detail?.title}`)
}

async function handleTips(item: CartoonChapter, _resolve: any) {
  // 免费
  if (item.is_free === 0) {
    return handleFreeAction(item, _resolve)
  }

  //   vip
  if (item.is_free === 1) {
    if (item.is_pay === 1) {
      return handleFreeAction(item, _resolve)
    }
    else {
      return open_share()
    }
  }

  // 汤币
  if (item.view_money !== 0) {
    if (item.is_pay === 1) {
      return handleFreeAction(item, _resolve)
    }

    return handleBuyAction(item, _resolve)
  }
}

function onBeginReading(chapter: CartoonChapter) {
  return new Promise((resolve) => {
    handleTips(chapter, resolve)
  })
}

function onPay() {
  listData.value = listData.value.map((item) => {
    return item.episode === buy_episode.value.episode
      ? {
          ...item,
          is_pay: 1,
        }
      : item
  })

  buy_episode.value.is_pay = 1

  handleFreeAction(buy_episode.value, buy_resolver)
}

function refresh() {
  const id = route.query.id
  refreshRecommends({ id })
  return execute({ id })
}

const listRef = useTemplateRef('list')
const { navStyle, resetScroll } = useScrollNavBar(listRef, 10)

onBeforeRouteUpdate(async (to) => {
  reset()
  await nextTick()

  const id = to.query.id
  refreshRecommends({
    id,
  })
  execute({
    id,
  })
})
const sort = ref(1)
function sort_directory() {
  sort.value *= -1
  listData.value.sort((a, b) => {
    if (sort.value === 1) {
      return a.episode - b.episode
    }

    return b.episode - a.episode
  })

  listData.value = [...listData.value]
}
provide('sort_directory', {
  sort,
  sort_directory,
})

function reset() {
  data.value = {} as any
  sid.value = undefined
  isRead.value = undefined
  activeTab.value = 0
  viewed_episodes.value = []
  resetScroll()
  _refresh()
  close()
}
const refreshPage = useRefresh()
const { key, activeTab } = useKeepAlive({
  getKey: () => route.query.id,

  reset: () => {
    reset()
    close()
  },

  deactivated: () => {
    return key.value !== route.query.id
  },

  active: () => {
    refresh()
  },

  async effect() {
    if (refreshPage.get('cartoon-detail', true)) {
      const id = route.query.id
      refreshRecommends({ id })
    }
  },
})

const is_show_all_buy = computed(() => {
  const { is_free, is_pay } = data.value?.detail ?? {}
  return is_free === 2 && !is_pay
})

function on_buy_all() {
  const { id } = route.query
  __.$Emitter.emit('pay', {
    api: CARTOON_BUY_ALL,
    params: {
      id,
    },
    onPay: (e: any) => {
      execute({ id })

      handleFreeAction(listData.value[0])
    },
    coins: data.value.detail.view_money,
    type: 'mh',
    title: '购买整部漫画',
    _type: 2,

  })
}

const scrollEl = useTemplateRef('scroll')
const { scrollTop } = useScrollTop(scrollEl)

useEmitterListener('cache', (e) => {
  if (e.module === 'like' && e.data.id === route.query.id) {
    data.value.detail.is_favorite = e.data.is_follow
  }
})
</script>

<template>
  <div :key="key" class="container">
    <dx-navbar :title="route.query.title" fixed :style="navStyle">
      <template #right>
        <dx-link class="!size-[24px]" to="/share/index">
          <img src="@assets/image-icons/share.png" alt="">
        </dx-link>
      </template>
    </dx-navbar>
    <div class="scroll-container">
      <dx-list
        ref="list"
        :loading="loading"
        :disabled-refresh="scrollTop > 0"
        :pull-down-refresh="refresh"
      >
        <div class="poster relative">
          <dx-image :src="data.detail?.thumb" />

          <div class="absolute left-0 bottom-0 w-full p-1 linear-bg-b">
            <h2 class="text-2xl line-clamp-2">
              {{ data.detail?.title }}
            </h2>
            <div class="flex items-center gap-x-[19px] text-sm text-base3 pb-2">
              <span v-if="data.detail?.views_count_str">{{'热度·' + data.detail?.views_count_str}}</span>
              <span v-if="data.detail?.likes_count_str">{{'收藏·'+ data.detail?.likes_count_str+'人'}}</span>
              <span>评论·xxx人</span>
            </div>
<!--            <div v-show="data.detail?.finished_str" class="text-sm">-->
<!--              {{ data.detail?.tags }} | {{ data.detail?.series }}话 ({{ data.detail?.finished_str }})-->
<!--            </div>-->
          </div>
        </div>
        <div class="container-scroller p-1">
          <div class="text-base3 text-sm">
            <dx-x-list class="mt-1" v-if="data.detail?.tags" :scrollbar="false">
              <ul class="flex justify-between items-center gap-x-[10px]">
                <li class="cat-li" v-for="(item, index) in data.detail?.tags.split(',').map(s => `#${s}`)" :key="index">
                  {{item}}
                </li>
              </ul>
            </dx-x-list>
            <h3 v-if="data.detail?.description" class="py-1 border-b-[1px] border-solid border-base9">
              简介：{{ data.detail?.description }}
            </h3>
            <!-- 目录 start-->
            <p class="mt-[15px] mb-1 text-2xl text-white font-semibold">
              目录
            </p>
            <cartoon-directory
              class="pb-1 border-b-[1px] border-solid border-base9"
              ref="scroll"
              collapse
              :viewed-episodes="viewed_episodes"
              :data="data.detail"
              :episodes="listData"
              @read="onBeginReading"
            >
              <template #header>
                <div v-if="is_show_all_buy" class="flex-center ml-auto text-sm text-[#ec9331] mr-1 " @click="on_buy_all">
                  <img class="!w-[21px] !h-[19px] mr-0.5" src="~/assets/image-icons/cart.png" alt="">
                  整部购买
                </div>
              </template>
            </cartoon-directory>
            <!-- 目录 end-->
            <p class="mt-[15px] mb-1 text-2xl text-white font-semibold">
              为你推荐
            </p>
            <div class="grid grid-cols-3 gap-x-1 gap-y-2">
              <cartoon-item
                v-for="cartoon in data.recommend_list"
                :key="cartoon.id"
                :size="5"
                :item="cartoon"
                replace
              />
            </div>
          </div>
        </div>
      </dx-list>
    </div>
    <div class="grid grid-cols-2">
      <dx-btn-like
        :id="route.query?.id"
        class="flex-center bg-base2"
        align="row"
        :use-toast="false"
        :size="0.5"
        :like="data.detail?.is_favorite === 1"
        api="api/comic/favorite"
        icon="star-o"
        active-icon="star"
      >
        <template #default="{ isLike }">
          <span>{{ isLike ? '已收藏' : '收藏' }}</span>
        </template>
      </dx-btn-like>

      <dx-button
        class="!h-5 !rounded-none"
        :round="false"
        @click="onBeginReading(isRead?._current_sid ?? listData[0])"
      >
        {{ isRead ? `继续阅读第${isRead._current_sid}话` : '开始阅读' }}
      </dx-button>
    </div>

    <!--  分享提示弹框 -->
    <dx-share-popup v-model:show="showShare" type="mh" show-cancel />
    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:show="showBuy"
      title="购买漫画章节 "
      :api="CARTOON_BUY"
      :params="{ id: route.query.id, episode: buy_episode?.episode }"
      :coins="buy_episode?.view_money ?? 0"
      :success-handler="res => res.status === 200 && !res.data.status"
      type="mh"
      @pay:success="onPay"
    />
  </div>
</template>

<style lang="postcss" scoped>
.poster {
  height: 225px !important;
}

.container-scroller {
  position: relative;
  top: -15px;
  z-index: 10;
  border-radius: 20px 20px 0 0;
  background-color: var(--dx-container-bg);
}
.cat-li {
  width: max-content;
  height: 25px;
  padding: 0 5px;
  line-height: 25px;
  color: var(--dx-base3-color);
  background: var(--dx-base5-color);
  border-radius: 12.5px;
}
</style>
