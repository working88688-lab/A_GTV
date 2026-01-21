<script setup lang="ts">
import type { VideoItem } from '~/types'
import type { LiveDetail, RouteItem, SaoItem } from '~/types/live-type'
import { random, uniqueId } from 'lodash-es'

const __ = useNuxtApp()
const route = useRoute()
const router = useRouter()
const id = ref('')
const barrage = ref('')
const selectHls = reactive({
  label: '',
  url: '',
})
const proxy_player = useTemplateRef('player')
const showDefinition = ref(false)

const userStore = useUserStore()
const { u: user } = userStore
// 推荐列表
const recommendList = ref<VideoItem[]>()
const { value: reward, open: showReward, close: closeReward } = useBoolean()

const { data, loading, execute: fetchVideo } = useMyFetch<LiveDetail>({
  api: 'api/live/detail',
  params: {
    id: route.query.id,
  },
  success() {
    // useDb('videos', toRaw(data.value.row))
    selectHls.label = data.value.live.use_hls?.label ?? ''
    selectHls.url = data.value.live.use_hls?.url ?? ''
  },
})
async function onPay() {
  init_fetch(route.query.id)
}

function init_fetch(id: any) {
  console.log('id: ', id)
  fetchVideo({
    id,
  })
}

// 隐藏遮罩层
const maskVisible = computed(() => {
  return data.value.live?.is_pay === 0 || data.value.live?.show === 'off'
})

// 获取推荐
function getRecommendList(id: any) {
  __.$Api.video.getVideoDetailRecommend({
    id,
  }).then((res: any) => {
    recommendList.value = res.data.list
  })
}

function onVideoEnd() {
  console.log('直播结束')
  init_fetch(route.query.id)
}

// 打开关闭弹幕
const playerStore = usePlayerStore()
const { danmuOpen } = storeToRefs(playerStore)
function toggleDanmu() {
  playerStore.toggleDanmu()
  const danmu = proxy_player.value?.proxy_player('getPlugin', 'danmu')
  danmu?.[danmuOpen.value ? 'start' : 'stop']?.()

  if (danmuOpen.value) {
    createComments()
  }
  return showToast(danmuOpen.value ? '弹幕已打开' : '弹幕已关闭')
}

// 发送弹幕
function sendBarrage() {
  // vip
  if (user.vip_level === 0) {
    __.$Alert({
      message: '请先获取VIP权限，再发送弹幕',
      showCancelButton: true,
      confirmButtonText: '立即开通',
      cancelButtonText: '取消',
    }).then(() => {
      router.push('/my/vip')
    })
    return false
  }
  if (!barrage.value) {
    return showToast('请输入弹幕内容')
  }
  const danmu = proxy_player.value?.proxy_player('getPlugin', 'danmu')

  danmu?.sendComment({
    duration: 5000,
    id: uniqueId('live_danmu_'),
    color: true,
    prior: true,
    txt: barrage.value,
    mode: 'scroll',
    style: {
      color: '#fff',
    },
  })

  barrage.value = ''
  showToast('发送成功')
}

// 根据骚话生成随机弹幕
const {
  data: sao,
  execute: saoExcute,
} = useMyFetch<SaoItem[]>({
  api: '/api/comments/saoTalk',
})
function createComments() {
  // 直播中的才生成
  if (data.value.live?.show === 'public') {
    saoExcute().then(() => {
      const danmu = proxy_player.value?.proxy_player('getPlugin', 'danmu')
      sao.value.forEach((item) => {
        const delay = random(0, 10) * 1000

        setTimeout(() => {
          danmu?.sendComment({
            duration: 5000,
            id: item.id,
            color: true,
            prior: true,
            txt: item.tips,
            mode: 'scroll',
            style: {
              color: '#fff',
            },
          })
        }, delay)
      })
    })
  }
}
// 购买
function beforePay() {
  __.$Emitter.emit('pay', {
    api: 'api/live/buy',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: data.value.live?.coins,
    type: 'live',
    title: '购买直播',
    _type: data.value.live?.type,
  })
}

// 打赏
const rewardApi = __.$Api.createApi({
  url: 'api/live/reward',
  axiosConfig: {
    showError: true,
    showSuccess: true,
  },
})
async function grantReward(amount: string) {
  if (!Number(amount)) {
    return __.$Toast('输入打赏金额～')
  }
  try {
    const res = await rewardApi({
      id: route.query.id,
      coins: amount,
    })
    userStore.info()
  }
  catch (error) {

  }
}

// 切换路线
function onSelectDefinition(definitionItem: RouteItem) {
  selectHls.label = definitionItem.label
  selectHls.url = definitionItem.url
  showDefinition.value = false
}

function onBack() {
  id.value = ''
  showDefinition.value = false
  closeReward()
  // @ts-ignore
  data.value = {}
}

onMounted(() => {
  if (!id.value || (id.value && id.value !== route.query.id)) {
    onBack()
    id.value = route.query.id as string
    init_fetch(route.query.id as string)
  }
})
onBeforeRouteUpdate(async (to) => {
  onBack()
  await nextTick()
  id.value = to.query.id as string

  init_fetch(to.query.id)
})
</script>

<template>
  <div v-if="id" :key="id" class="container">
    <dx-loading v-if="loading" color="#fff" />

    <div class="live-content relative">
      <xg-live-player
        ref="player"
        :active="data.live?.is_pay === 1 && !!selectHls.url"
        :poster="data.live?.cover"
        :src="selectHls.url"
        @played="createComments"
        @end="onVideoEnd"
      />
      <!-- 遮罩层 -->
      <div v-if="maskVisible" class="live-mask absolute left-0 top-0 flex-col-center">
        <template v-if="data.live?.show === 'off'">
          主播已下线，请前往观看其他主播
        </template>
        <!-- vip -->
        <template v-else-if="data.live?.type === 1">
          <h3 class="text-default mb-[18px]">
            温馨提示
          </h3>
          <p class="h-[40px] text-default">
            开通VIP可畅看直播
          </p>
          <div class="btns">
            <dx-button
              round
              class="w-[100px]"
              size="small"
              color="rgba(255, 255, 255, 0.2)"
              @click="router.back"
            >
              取消
            </dx-button>
            <dx-button
              round
              class="w-[100px] !ml-3.5 vip"
              size="small"
              to="/my/vip"
            >
              开通VIP
            </dx-button>
          </div>
        </template>
        <!-- 金币 -->
        <template v-else>
          <h3 class="text-default mb-[18px]">
            温馨提示
          </h3>
          <p class="h-[40px] w-[226px] text-default text-center">
            {{ data?.live?.coins }}金币解锁{{ data.live?.username }}直播，剩余可用金币{{ user.coins }}
          </p>
          <div class="btns">
            <dx-button
              round
              class="w-[100px] charge"
              size="small"
              to="/my/recharge?type=1"
            >
              立即充值
            </dx-button>
            <dx-button
              round
              class="w-[100px] !ml-3.5 vip"
              size="small"
              @click="beforePay"
            >
              立即购买
            </dx-button>
          </div>
        </template>
      </div>
      <div class="break flex-center" @click="router.back">
        <van-icon name="arrow-left" />
      </div>
      <!-- 清晰度 -->
      <transition name="van-slide-right">
        <div v-show="showDefinition" class="definition  overflow-auto">
          <div class="grid grid-cols-1 text-white">
            <div
              v-for="item in data.live?.hls"
              :key="item.label"
              class="px-1 py-0.5 flex van-hairline--bottom items-center definition-item"
              @click="onSelectDefinition(item)"
            >
              {{ item.label }}

              <van-icon v-show="selectHls.label === item.label" class="ml-auto" name="success" />
            </div>
          </div>
        </div>
      </transition>
    </div>
    <div class="operate-btn flex items-center justify-between px-2.2">
      <!-- 弹幕 -->
      <div class="barrage flex-center">
        <van-field
          v-model="barrage"
          placeholder="点我发弹幕"
          class="w-[108px]"
        >
          <template #right-icon>
            <div class="icon relative" @click="toggleDanmu">
              <span class="text-normal">弹</span>
              <img v-if="danmuOpen" class="size-1 absolute left-[10px] bottom-[2px]" src="~/assets/images/live/right.png" alt="">
<!--              <img v-else class="!size-[18px]" src="~/assets/image-icons/live/danmu-off.png" alt="icon" />-->
            </div>
          </template>
        </van-field>
        <dx-button
          round
          class="!w-[45px] !h-[28px] p-0"
          size="small"
          @click="sendBarrage"
        >
          发送
        </dx-button>
      </div>
      <!-- 切换 -->
      <div class="flex-center">
        <div class="change-way flex-center" @click="showDefinition = !showDefinition">
          <img class="size-3" src="~/assets/images/live/change.png" alt="">
          <span class="text-sm text-[#eeeeee]">切换路线</span>
        </div>
        <img
          class="size-[28px]"
          src="~/assets/images/live/wallet.png"
          alt=""
          @click="showReward"
        >
      </div>
    </div>

    <dx-list class="flex-1 px-2.2">
      <!-- info -->
      <div class="flex items-center">
        <div class="size-[44px] rounded-full overflow-hidden mr-[8px]">
          <dx-image :src="data?.live?.thumb" />
        </div>
        <div class="w-[144px] text-xl font-medium truncate mr-[6px]">
          {{ data?.live?.username }}
        </div>
        <!-- <div class="vip">
          至尊SVIP
        </div> -->
      </div>
      <!-- data -->
      <div class="py-2.2 flex items-center justify-between text-sm text-base3">
        <div>{{ $Utils.formatNumber(data.live?.view_count, 'en')  }} 观众</div>
        <dx-btn-like
          :id="data.live?.id"
          align="row"
          :like="data.live?.is_like === 1"
          :likes="data.live?.like_count"
          api="api/live/like"
          :use-toast="false"
          size="0.6rem"
          icon="heart-line"
          active-icon="heart"
          active-color="#ff416a"
        >
          <template #default="{ likes }">
            {{ $Utils.formatNumber(likes, 'en') }}
          </template>
        </dx-btn-like>

        <dx-btn-like
          :id="data.live?.id"
          align="row"
          :like="data.live?.is_favorite === 1"
          :likes="data.live?.favorite_count"
          :filled="data.live?.is_favorite !== 1"
          api="api/live/favorite"
          :use-toast="false"
          size="0.6rem"
          icon="start"
          active-icon="start-o"
          active-color="#ce9500"
        >
          <template #default="{ likes }">
            {{ $Utils.formatNumber(likes, 'en') }}
          </template>
        </dx-btn-like>

        <dx-link class="flex-center" to="/my/proxy">
          <nuxt-icon class="text-3xl" name="share" />
          <span class="ml-0.5">分享</span>
        </dx-link>
      </div>
      <!-- 广告 -->
      <dx-ads v-if="data.banners?.length" :list="data.banners" padding-x="px-0" />

      <div class="text-2xl font-medium mb-1.5">
        热门直播
      </div>
      <!-- <div class="dx-grid-2 px-0">
        <live-item v-for="(item, _index) in recommendList" :key="item.id + _index" :item="item" />
      </div> -->
      <dx-hoc-list
        ref="list"
        class="grid grid-cols-2 gap-1"
        :refresh="false"
        :pullup="false"
        api="api/live/recommend"
        :params="{ id: route.query.id }"
      >
        <template #item="{ item }">
          <live-item :key="item.id" replace :item />
        </template>
      </dx-hoc-list>
    </dx-list>
  </div>
  <!-- 打赏 -->
  <live-reward v-model:show="reward" title="打赏" @submit="grantReward" />
</template>

<style lang="less" scoped>
.container {
  :deep(.dx-like) {
    .nuxt-icon {
      margin-right: 4px;
    }
  }
  .definition {
    --van-border-color: #f5f5f5;
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 11; 
  }
}

.live-content {
  height: 210.5px;

  .live-mask {
    width: 100%;
    height: 100%;
    z-index: 19;
    background-color: rgba(28, 38, 57, 0.9);
  }

  .break {
    position: absolute;
    left: 12px;
    top: 10px;
    width: 24px;
    height: 24px;
    padding: 6px 9.5px 6px 8.5px;
    border-radius: 22px;
    background-color: rgba(0, 0, 0, 0.3);
    z-index: 19;
  }

  .btns {
    margin-top: 18px;

    :deep(.van-button) {
      border-radius: 18px;
      border: none;

      &.charge {
        background-image: linear-gradient(107deg, #afc7f5 0%, #4a95ff 100%);

        .van-button__text {
          color: #333;
        }
      }

      &.vip {
        background-color: transparent;
        background-image: linear-gradient(107deg, #ffe391 0%, #ff9500 100%);

        .van-button__text {
          color: #333;
        }
      }
    }
  }
}

.operate-btn {
  padding-top: 8px;
  margin-bottom: 12.5px;

  .barrage {
    :deep(.van-field) {
      width: 108px;
      height: 28px;
      margin: 0 7px 0 0;
      padding: 1px 12px 1px 8px;
      border-radius: 42px;
      background-color: rgba(255, 255, 255, 0.1);
      font-size: 12px;

      input::placeholder {
        font-size: 12px;
        color: var(--dx-base6-color);
      }
    }

    .icon {
      color: #fff;
    }
  }

  .change-way {
    padding: 5px;
    margin-right: 8px;
    border-radius: 27.5px;
    background-color: rgba(255, 255, 255, 0.1);
  }
}

.vip {
  padding: 1px 6px;
  border-radius: 16px;
  background-color: #fff9ee;
  color: #60270b;
  font-size: 10px;
}
</style>
