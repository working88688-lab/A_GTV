<script setup lang="ts">
import type { Novel, StoryData } from '~/types'
import coinsicon from '~/assets/images/comics/coins.png'

const { u: user } = useUserStore()
const route = useRoute()
const router = useRouter()
const __ = useNuxtApp()
const scrollerRef = ref()
const showComicsReader = ref(false)
const showAllDirectory = ref(false)
const sid = ref()
const globalStore = useGlobalStore()

const {
  data: pageData,
  execute,
  loading,
} = useGtvFetch<StoryData>({
  api: '/api/story/detail',
  success() {
    useDb('novels', toRaw(pageData.value))
  },
})
const {
  data,
  execute: recommend,
  loading: recLoading,
} = useGtvFetch<{ list: Array<Novel> }>({
  api: '/api/story/recommend',
  success() {},
})

const isRead = ref<GraphicHistory>({
  id: undefined,
  s_id: undefined,
})
function updateRead() {
  const { id } = route.query
  const _isRead = onQueryHistory(Number(id), 'story')
  if (_isRead) {
    isRead.value = {
      ..._isRead,
    }
  }
  else {
    isRead.value = {
      id: undefined,
      s_id: undefined,
    }
  }
}
const liking = __.$Api.createGtvApi({
  url: '/api/story/liking',
})
async function onLike() {
  await liking({
    id: pageData.value!.id,
  })
  const expectLike = pageData.value!.is_like === 0
  pageData.value!.is_like = expectLike ? 1 : 0
  pageData.value!.favorites = expectLike ? pageData.value!.favorites + 1 : pageData.value!.favorites - 1
}
async function handleVipAction() {
  await __.$Alert({
    title: '开通会员',
    message: 'VIP可查看精彩小说 开通VIP来享用吧！',
    teleport: 'body',
    closeOnClickOverlay: true,
    confirmButtonColor: 'linear-gradient(to right, #6de6fb, #428af7)',
    confirmButtonText: '前往开通',
  })

  __.$NavigateTo('/my/vip')
}

function onAlldirectory() {
  showAllDirectory.value = true
}
const buy = __.$Api.createGtvApi({
  url: '/api/story/buy',
})
function handleFreeAction(index: number) {
  showComicsReader.value = true
  const item = pageData.value!.series[index]
  sid.value = item.series
}
async function handleBuyAction(index: number) {
  await __.$Alert({
    title: '购买整本小说',
    confirmButtonText: '立即购买',
    closeOnClickOverlay: true,
    confirmButtonColor: 'linear-gradient(to right, #6de6fb, #428af7)',
    message: () =>
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            marginTop: '0.4rem',
          },
        },
        [
          h(
            'div',
            {
              style: { display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: '0.6rem' },
            },
            [
              h('img', { src: coinsicon, style: { width: '0.6rem', height: '0.6rem' } }),
              h(
                'div',
                { style: { marginLeft: '0.2rem', fontSize: '0.65rem', color: '#fa8e2b' } },
                `${pageData.value!.coins}金币`,
              ),
            ],
          ),
          h(
            'div',
            {
              style: {
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'start',
                justifyContent: 'space-between',
                width: '100%',
              },
            },
            [
              h('div', { style: { whiteSpace: 'nowrap', marginRight: '0.3rem' } }, '小说名称'),
              h('div', null, pageData.value!.title),
            ],
          ),
        ],
      ),
  })
  const { id } = route.query

  const { data } = await buy({
    id,
  }) as any

  if (data.status) {
    __.$Toast(data.msg)
    pageData.value!.is_pay = 1
    handleFreeAction(index)
  }
}

function handleTips(item: Novel, index: number) {
  const seriesList = pageData.value!.series
  const coinsNumber = pageData.value!.coins
  const isPays = pageData.value!.is_pay

  if (seriesList.length <= 5 && isPays === 0) {
    if (coinsNumber > 0) {
      return handleBuyAction(index)
    }
    else {
      if (user.is_vip === 0) {
        return handleVipAction()
      }
    }
  }

  if (seriesList.length > 5 && seriesList.length < 10 && isPays === 0) {
    if (item.series > 1) {
      if (coinsNumber > 0) {
        return handleBuyAction(index)
      }
      else {
        if (user.is_vip === 0) {
          return handleVipAction()
        }
      }
    }
  }

  if (seriesList.length >= 10 && isPays === 0) {
    if (item.series > 2) {
      if (coinsNumber > 0) {
        return handleBuyAction(index)
      }
      else {
        if (user.is_vip === 0) {
          return handleVipAction()
        }
      }
    }
  }
  handleFreeAction(index)
}

function onBeginReading() {
  if (isRead.value) {
    const isReadNumber = isRead.value.s_id ?? 0
    if (isReadNumber >= 0) {
      const index = isReadNumber - 1
      const episode = pageData.value!.series[index] ?? 1
      handleTips(episode, index >= 0 ? index : 0)
    }
    else {
      const episode = pageData.value!.series[0] ?? 1
      handleTips(episode, 0)
    }
  }
  else {
    const episode = pageData.value!.series[0] ?? 1
    handleTips(episode, 0)
  }
}

async function onReplace(item: StoryData) {
  __.$Replace(`/story?id=${item.id}`)
}

async function init(id: number) {
  await execute({
    id,
  })
  recommend({
    id,
  })
  updateRead()
}
watch(
  () => route.query.id,
  async (val) => {
    init(Number(val))
    await nextTick()
    scrollerRef.value?.scrollTo(0, 0)
  },
)
onBeforeMount(async () => {
  const { id } = route.query
  init(Number(id))
})
</script>

<template>
  <div class="container">
    <!--  -->
    <div class="thumb-bg">
      <dx-image :key="pageData?.thumb_full" :src="pageData?.thumb_full" />
    </div>
    <!--  -->
    <dx-navbar
      class="custom-nav-bar"
      :border="false"
      left-arrow
      @click-left="router.back"
    >
      <template #right>
        <dx-link to="/share/index">
          <nuxt-icon name="share4" class="text-4xl" filled />
        </dx-link>
      </template>
    </dx-navbar>
    <div class="scroll-container">
      <dx-list ref="scrollerRef" v-model:loading="loading" :is-ready="!loading">
        <div class="novel-info px-2.2 pt-[34px] pb-2.5">
          <h3 class="text-3xl font-medium mb-1">{{ pageData?.title }}</h3>
          <div class="count-info flex items-center text-mini text-[#eeeeee] gap-2.5">
            <div>热度·{{ $Utils.formatNumber(pageData?.rating ?? 0) }}</div>
            <div>收藏·{{ $Utils.formatNumber(pageData?.favorites ?? 0) }}</div>
            <div>评论·{{ $Utils.formatNumber(pageData?.recommend ?? 0) }} 人</div>
          </div>
        </div>
        <div class="content p-2.2">
          <div class="flex flex-wrap mb-1">
            <dx-tag v-for="item in pageData?.tags_list" :text="item"/>
          </div>
          <div class="desc">
            <span>简介：</span>
            {{ pageData?.desc }}
          </div>

          <div class="catalog mt-2.5">
            <h3 class="text-2xl">
              目录
            </h3>
            <novel-chapter-item
              v-for="(item, index) in pageData?.series?.slice(0, 3)"
              :item="item"
              :data="pageData"
              :index="item.series"
              @pay="handleTips(item, index)"
            />

            <div class="py-2.5 text-center">
              <dx-button
                v-if="pageData?.series?.length > 12"
                round
                type="default"
                class="all"
                @click="onAlldirectory"
              >
                查看全部章节
              </dx-button>
            </div>

            <!-- 推荐 -->
            <div class="recommend py-2.5 border-t border-[#444]">
              <h3 class="text-2xl mb-2.1">
                为您推荐
              </h3>
              <div class="list dx-grid-3 p-0 gap-x-[6.5px] gap-y-2.1">
                <novel-item
                  v-for="(cardItem) in data?.list"
                  :key="cardItem.id"
                  :item="cardItem"
                  class="graphic-information"
                />
              </div>
            </div>
          </div>
        </div>
      </dx-list>
    </div>
    <div v-show="!loading" class="fixed-bottom flex-center gap-[19px] text-base3">
      <div class="flex-center gap-0.5" @click="onLike">
        <nuxt-icon v-if="pageData?.is_like" name="heart" class="text-3xl text-mred" />
        <nuxt-icon v-else name="heart-line" class="text-3xl" />
        <span>{{ $Utils.formatNumber(pageData?.favorites ?? 0) }}</span>
      </div>
      <dx-link to="/share/index" class="flex-center gap-0.5">
        <nuxt-icon name="share" class="text-3xl" />
        <span>分享</span>
      </dx-link>
      <dx-button class="flex-1" round @click="onBeginReading">
        {{ isRead && isRead.s_id ? `继续阅读 ${isRead.s_id} 话` : '开始阅读' }}
      </dx-button>
    </div>
    <!-- 目录 -->
    <novel-directory
      v-model:show="showAllDirectory"
      :sid="sid"
      :data="pageData"
      @select="handleTips"
      @like="onLike"
      @update:history="updateRead"
    />

    <!-- 阅读 -->
    <novel-reader
      v-model:show="showComicsReader"
      :sid="sid"
      :data="pageData"
      @select="handleTips"
      @like="onLike"
      @update:history="updateRead"
    />
  </div>
</template>

<style lang="less" scoped>
@import '@styles/comics.less';
</style>
