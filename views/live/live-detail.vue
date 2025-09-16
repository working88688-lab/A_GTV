<script setup lang="ts">
import type { MvData, VideoItem } from '~/types'

const __ = useNuxtApp()
const route = useRoute()
const router = useRouter()
const id = ref('')
const barrage = ref('')
const previewEnd = ref(false)
const playerRef = ref()

const { u: user } = useUserStore()
// 推荐列表
const recommendList = ref<VideoItem[]>()
const { value: reward, open: showReward, close: closeReward } = useBoolean()

const { data, loading, execute: fetchVideo } = useGtvFetch<MvData>({
  api: 'api/mvnew/detail',
  params: {
    id: route.query.id,
  },
  success() {
    useDb('longs', toRaw(data.value.row))
  },
})

const play_url = computed(() => {
  const { is_club, is_pay, isfree, preview_video } = data.value.row
  if (is_club || is_pay || (isfree && __.$Store.user.u.vip_level)) {
    return data.value.row.source_240 || preview_video
  }
  return preview_video
})

// 隐藏遮罩层
const maskVisible = computed(() => {
  // 已经是会员 直播类型为会员，隐藏遮罩层
  const { coins } = data.value.row
  return coins > 0 || (coins === 0 && user.vip_level === 0)
})

// 获取推荐
function getRecommendList(id: any) {
  __.$Api.gtvVideo.getVideoDetailRecommend({
    id,
  }).then((res: any) => {
    recommendList.value = res.data.list
  })
}

function onVideoEnd() {
  if (data.value?.row?.preview_tip) {
    previewEnd.value = true
  }
}
function onBack() {
  id.value = ''
  // @ts-ignore
  data.value = {}
  // closeGroupLayer()
  previewEnd.value = false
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
}

// 打赏
function grantReward(amount: string) {
  if (Number(amount) > user.coins) {
    __.$Toast('金币不足')
    return false
  }
}

// 切换路线
function changeWay() {}

function init_fetch(id: string) {
  fetchVideo({ id })
  getRecommendList(id)
}
onMounted(() => {
  if (!id.value || (id.value && id.value !== route.query.id)) {
    onBack()
    id.value = route.query.id as string
    init_fetch(route.query.id as string)
  }
})
onBeforeRouteUpdate((to) => {
  previewEnd.value = false
  id.value = to.query.id as string
  init_fetch(to.query.id as string)
})
useListener('cache', async (cacheData) => {
  if (cacheData.type === 'follow') {
    if (data.value.row.user.uuid === cacheData.data.uuid) {
      data.value.row.user.is_follow = cacheData.data.is_attention
    }
  }
})
</script>

<template>
  <div v-if="id" :key="id" class="container">
    <dx-loading v-if="loading" color="#fff" />

    <div class="live-content relative">
      <xg-player
        v-if="!previewEnd"
        ref="playerRef"
        :active="!!id"
        :src="play_url"
        :poster="data.row?.cover_thumb_url"
        :preview-config="{
          mode: +!!data?.row?.preview_tip,
        }"
        :autoplay="false"
        @end="onVideoEnd"
      />
      <!-- 遮罩层 -->
      <div v-if="maskVisible" class="live-mask absolute left-0 top-0 flex-col-center">
        <h3 class="text-default mb-[18px]">
          温馨提示
        </h3>
        <p v-if="data?.row?.coins" class="h-[40px] w-[226px] text-default text-center">
          {{ data?.row?.coins }}金币解锁ruirui-166直播，剩余可用金币{{ user.coins }}
        </p>
        <p v-else class="h-[40px] text-default">
          开通VIP可畅看直播
        </p>
        <div class="btns">
          <!-- coins -->
          <template v-if="data?.row?.coins">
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
            >
              立即购买
            </dx-button>
          </template>
          <!-- VIP -->
          <template v-else>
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
              to="/my/vip?type=0"
            >
              开通VIP
            </dx-button>
          </template>
        </div>
      </div>
      <div class="break flex-center" @click="router.back">
        <van-icon name="arrow-left" />
      </div>
    </div>
    <dx-list class="flex-1 px-2.2">
      <div class="operate-btn flex items-center justify-between">
        <!-- 弹幕 -->
        <div class="barrage flex-center">
          <van-field
            v-model="barrage"
            placeholder="点我发弹幕"
            class="w-[108px]"
          >
            <template #right-icon>
              <div class="icon relative">
                <span class="text-normal">弹</span>
                <img class="size-1 absolute left-[10px] bottom-[2px]" src="~/assets/images/live/right.png" alt="">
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
          <div class="change-way flex-center" @click="changeWay">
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
      <!-- info -->
      <div class="flex items-center">
        <div class="size-[44px] rounded-full overflow-hidden mr-[8px]">
          <dx-image src="" />
        </div>
        <div class="w-[144px] text-xl font-medium truncate mr-[6px]">
          这是昵称显示八个字八个字
        </div>
        <div class="vip">
          至尊SVIP
        </div>
      </div>
      <!-- data -->
      <div class="py-2.2 flex items-center justify-between text-sm text-base3">
        <div>39.0w 观众</div>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="heart-line" />
          <span class="ml-0.5">1.2k</span>
        </div>
        <div class="flex-center">
          <nuxt-icon class="text-2xl" name="start" :filled="true" />
          <span class="ml-0.5">10.3w</span>
        </div>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="share" />
          <span class="ml-0.5">分享</span>
        </div>
      </div>
      <!-- 广告 -->
      <dx-ads v-if="data.ads?.length" :list="data.ads" />

      <div class="text-2xl font-medium mb-1.5">热门直播</div>
      <div class="dx-grid-2 px-0">
        <live-item v-for="(item, _index) in recommendList" :key="item.id + _index" :item="item" />
      </div>
    </dx-list>
  </div>
  <!-- 打赏 -->
  <live-reward v-model:show="reward" title="打赏" @submit="grantReward" />
</template>

<style lang="less" scoped>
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
