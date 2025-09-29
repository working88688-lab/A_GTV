<script setup lang="ts">
import type { CartoonChapter, CartoonData } from '~/types'

const __ = useNuxtApp()
const route = useRoute()
const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)
const sid = ref()
const isRead = ref<any>()
const buy_episode = ref()

const viewed_episodes = ref<number[]>([])

const { value: showBuy, open: open_Buy } = useBoolean()

useNavbarTitle()

const { data, loading, execute } = useGtvFetch<CartoonData>({
  api: '/api/manhua/detail',
  success() {
    data.value.series.forEach(item => {
      item.local_free = isFreeFn(item.episode)
    })
    const { id, is_free, thumb_full, title } = data.value
    useDb('comics', {
      id,
      is_free,
      thumb:thumb_full,
      title,
    })
  },
})

const {
  listData,
  reset: _refresh,
  loading: loadingDirs,
  refresh: refreshRecommends,
} = useFetchGtvList<CartoonData>({
  api: '/api/manhua/recommend'
})

let buy_resolver: any
async function handleBuyAction(_item: CartoonChapter, _resolve?: any) {
  buy_resolver = _resolve

  buy_episode.value = {
    ..._item
  }
  open_Buy()
}

const router = useRouter()
function handleFreeAction(_item: CartoonChapter, _resolve?: any) {
  _resolve?.()
  isRead.value = { _current: _item }
  router.push(`/cartoon/reader?id=${route.query.id}&sid=${_item.episode}&title=第${_item.episode}话`)
}

async function handleTips(item:CartoonChapter, _resolve: any) {
  // 免费
  if (item.local_free) {
    return handleFreeAction(item, _resolve)
  } else if (data.value.coins > 0) {
    // 金币
    return handleBuyAction(item, _resolve)
  } else {
    // vip
    if(user.value.is_vip === 1) {
      return handleFreeAction(item, _resolve)
    } else {
      // 判断用户非vip
      return openBuyVip(_resolve)
    }
  }
}

async function openBuyVip(_resolve:any) {
  await __.$Alert({
    title: '开通会员',
    message: 'VIP可查看精彩漫漶 开通VIP来享用吧！',
    teleport: 'body',
    closeOnClickOverlay: true,
    confirmButtonColor: 'linear-gradient(to right, #6de6fb, #428af7)',
    confirmButtonText: '前往开通',
  })
  _resolve()
  __.$NavigateTo('/my/vip')
}

function onBeginReading(item:CartoonChapter) {
  return new Promise((resolve) => {
    handleTips(item, resolve)
  })
}

function onPay() {
  data.value.is_pay = 1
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

// 5-10话前1话免费大于10话前两话免费 
function isFreeFn(episode:number) {
    const seriesList = data.value?.series
    const isPays = data.value?.is_pay

    // 如果已经付费，直接免费处理
    if (isPays !== 0) {
      return true
    }
  
    const episodeThreshold =
      seriesList.length >= 5 &&  seriesList.length < 10? 1 :
        seriesList.length > 10 ? 2 :
          0
    if (episode > episodeThreshold) {
      return false
    }
    // 默认免费处理
    return true
}

useEmitterListener('cache', (e) => {
  if (e.module === 'like' && e.data.id === route.query.id) {
    data.value.is_favorite = e.data.is_follow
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
        :pull-down-refresh="refresh"
      >
        <div class="poster relative">
          <dx-image :src="data?.thumb_full" />

          <div class="absolute left-0 bottom-0 w-full p-1 linear-bg-b">
            <h2 class="text-2xl line-clamp-2">
              {{ data?.title }}
            </h2>
            <div class="flex items-center gap-x-[19px] text-sm text-base3 pb-2">
              <span v-if="data?.rating">{{'热度·' + $Utils.formatNumber(data?.rating ?? 0)}}</span>
              <span v-if="data?.favorites">{{'收藏·'+ $Utils.formatNumber(data?.favorites ?? 0)+'人'}}</span>
<!--              <span>评论·xxx人</span>-->
            </div>
          </div>
        </div>
        <div class="container-scroller p-1">
          <div class="text-base3 text-sm">
            <dx-x-list class="mt-1" v-if="data?.tags" :scrollbar="false">
              <ul class="flex justify-between items-center gap-x-[10px]">
                <li class="cat-li" v-for="(item, index) in data?.tags_list.map(s => `#${s}`)" :key="index">
                  {{item}}
                </li>
              </ul>
            </dx-x-list>
            <h3 v-if="data?.description" class="py-1 border-b-[1px] border-solid border-base9">
              简介：{{ data?.description }}
            </h3>
            <!-- 目录 start-->
            <p class="mt-1 text-xl text-white font-semibold">
              目录
            </p>
            <cartoon-directory
              class="pb-1 border-b-[1px] border-solid border-base9"
              ref="scroll"
              collapse
              :viewed-episodes="viewed_episodes"
              :data="data"
              :episodes="data.series"
              @read="onBeginReading"
            >
            </cartoon-directory>
            <!-- 目录 end-->
            <p class="mt-[15px] mb-1 text-2xl text-white font-semibold">
              为你推荐
            </p>
            <div class="grid grid-cols-3 gap-x-1 gap-y-2">
              <cartoon-item
                v-for="cartoon in listData"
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
    <div class="grid grid-cols-2 justify-between p-2">
      <div class="flex items-center justify-between px-3 opacity-75">
        <dx-btn-like
          :id="data.id"
          :like="data.is_like"
          :likes="data.favorites"
          :size="0.54"
          :params="{id: data.id}"
          api="/api/manhua/liking"
          :use-toast="false"
          align="row"
        />
        <dx-link class="flex items-center justify-end" to="/share/index" @click.stop>
           <img class="w-[20px] h-[20px]" src="~/assets/image-icons/share.png" alt="share"> 
          分享
        </dx-link>
      </div>
      <dx-button
        class="!h-5 !rounded-3xl !bg-blue-fade"
        :round="false"
        @click="onBeginReading(isRead?._current ?? data.series[0])"
      >
        {{ isRead?._current ? `继续阅读第${isRead._current.episode}话` : '开始阅读' }}
      </dx-button>
    </div>
    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:show="showBuy"
      title="购买整部漫画"
      api="/api/manhua/buy"
      :params="{ id: route.query.id}"
      :coins="data?.coins ?? 0"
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
