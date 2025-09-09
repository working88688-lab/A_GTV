<script setup lang="ts">
import iconGain from '~/assets/images/my/icon-gain.png'
import iconStart from '~/assets/images/my/icon-start.png'
import iconOfficial from '~/assets/images/my/icon-official.png'
import iconMore from '~/assets/images/my/icon-more.png'
import iconPhone from '~/assets/images/my/icon-phone.png'
import iconVip from '~/assets/images/my/icon-vip.png'
import iconFan from '~/assets/images/my/icon-fan.png'


interface WorkItem {
  name: string
  num: number
}

interface Raider {
  title: string
  url: string
  isHot: 0 | 1
  cover: string
}

interface Article {
  title: string
  cover: string
  url: string
}

interface IConfig {
  creator: {
    avatar: string[]
    income_month: number
    income_today: number
    income_total: number
    value: string
    tip: string
    tip_color: string
    num: number
  }
  works: {
    name: string
    item: {
      all: WorkItem
      quit: WorkItem
      reject: WorkItem
      release: WorkItem
      submit: WorkItem
    }
  }
  club: {
    count: string
    has: boolean
    id: number
    num: string
    text: string
    desc: string
    status: number
  }

  raiders: Array<Raider>

  article: Array<Article>
}

const { value: applyLayer, open: showApply, close: closeApply } = useBoolean()

const menuList = [
  { icon: iconGain, title: '收益丰厚', sub: '你传视频，出后平台与你共同赚钱', link: '' },
  { icon: iconStart, title: '立即开始', sub: '立刻就能开始创作，创作课程培训，高速审核', link: '' },
  { icon: iconOfficial, title: '官方支持', sub: '独有作者标志，海量官方流量支持，绝佳曝光机会', link: '' },
  { icon: iconMore, title: '更多玩法', sub: '好作品高收益，优秀创作者可获得更优秀待遇', link: '' },
]

const conditionList = computed(() => {
  return [
    { icon: iconPhone, title: '注册绑定手机号', status: 0 },
    { icon: iconVip, title: 'VIP等级月卡及以上', status: 0 },
    { icon: iconFan, title: '累计粉丝达到 1000', status: 1 },
  ]
})

const { data, loading, execute } = useMyFetch<IConfig>({
  api: 'api/Produce/center',
  // immediate: true,
})

const __ = useNuxtApp()
const { u: user } = storeToRefs(useUserStore())

const router = useRouter()
function createClub() {
  if (user.value.creator !== 4) {
    return __.$Toast('只有认证创作者才可以创建粉丝团')
  }
  router.push(`/user/create-club`)
}
</script>

<template>
  <div class="container">
    <van-nav-bar
      title="加入创作者"
      left-arrow
      @click-left="router.back"
      @click-right="showApply"
    >
      <template #right>
        <div class="text-base14 text-sm">
          成为制片人
        </div>
      </template>
    </van-nav-bar>
    <dx-list :loading="loading" :pull-down-refresh="execute" class="px-2.2 pt-[32px] pb-[46.5px]">
      <h3 class="title">创作者专享特权</h3>
      <div class="menu dx-grid-2 gap-[13px]">
        <div class="menu-item flex-col-center gap-2.1" v-for="item in menuList" :key="item.icon">
          <img class="size-[60px]" :src="item.icon" alt="">
          <h4 class="text-2xl text-base14">{{ item.title }}</h4>
          <p class="text-sm text-base8 text-center font-medium">{{ item.sub }}</p>
        </div>
      </div>
      <div class="apply flex-center">
        <span>申请成为创作者</span>
      </div>
      <div class="tips text-normal text-base6">
        满足以下条件即可申请创作者，申请通过后即可上传视频赚收益
      </div>

      <div class="condition">
        <div class="condition-item flex items-center justify-between" v-for="item in conditionList" :key="item.icon">
          <div class="flex-center gap-2.1">
            <img class="size-[32px]" :src="item.icon" alt="">
            <h3>{{ item.title }}</h3>
          </div>
          <div :class="`text-sm ${item.status === 0 ? 'text-[#666666]' : 'text-[#53ed94]'}`">
            {{ item.status === 0 ? '未达标' : '已达标' }}
          </div>
        </div>
      </div>

      <dx-button class="w-full apply-now" round disabled>立即申请</dx-button>
    </dx-list>
  </div>
  <apply-producer v-model:show="applyLayer"/>
</template>

<style lang="less" scoped>
.container {
  background-image: url("~/assets/images/my/creation-bg.png");
  background-size: cover;
  background-repeat: no-repeat;

  .title {
    position: relative;
    width: fit-content;
    padding: 0 49px;
    margin: 0 auto 28px;
    font-size: 24px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: normal;
    text-align: center;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    background-image: linear-gradient(to bottom, #fff, var(--dx-base14-color));

    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 5px;
      width: 40.5px;
      height: 14px;
      background-image: url("~/assets/images/my/creation-title.png");
      background-size: contain;
      background-repeat: no-repeat;
    }

    &::before {
      left: 0;
      transform: rotateY(-180deg);
    }

    &::after {
      right: 0;
    }
  }

  .menu {
    padding: 0;
    margin-bottom: 34px;

    .menu-item {
      padding: 24px 19px;
      border-radius: 12px;
      background-color: rgba(255, 255, 255, 0.1);
    }
  }

  .apply {
    width: 259px;
    height: 39px;
    margin: 0 auto 17px;
    background-image: url("~/assets/images/my/btn-apply.png");
    background-size: contain;
    background-repeat: no-repeat;

    span {
      font-size: 18px;
      font-weight: 600;
      background-image: linear-gradient(to bottom, #fff, #33fff8);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .tips {
    height: 39px;
    width: 252.5px;
    margin: 0 auto 13px;
    text-align: center;
  }

  .condition {
    margin-bottom: 40px;

    .condition-item {
      margin-bottom: 15px;
      padding: 9.5px 15px;
      border-radius: 12px;
      background-color: rgba(255, 255, 255, 0.1);

      h3 {
        font-size: 15px;
        font-weight: 500;
        color: rgba(204, 204, 204, 0.8);
      }
    }
  }

  .apply-now {
    --van-button-default-height: 44px;

    :deep(.van-button__text) {
      opacity: 0.5;
      font-size: 16px;
      font-weight: 500;
    }
  }

  :deep(.van-button--disabled) {
    opacity: 1;
    background-color: #444444;
    border-color: transparent;
  }
}
</style>
