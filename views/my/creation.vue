<script setup lang="ts">
import fans from '~/assets/images/creator/fans.png'
import newIcon from '~/assets/images/creator/new.png'
import popular from '~/assets/images/creator/popular.png'
import profit from '~/assets/images/creator/profit.png'
import rich from '~/assets/images/creator/rich.png'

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

const { data, loading, execute } = useMyFetch<IConfig>({
  api: 'api/Produce/center',
  immediate: true,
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

// 榜单分类
const ranks = [
  {
    title: '新人榜',
    icon: newIcon,
    type: 'new',
    backgroundColor: 'rgba(243, 149, 93, 0.1)',
  },
  {
    title: '最赚钱',
    icon: profit,
    type: 'profit',
    backgroundColor: 'rgba(107, 89, 216, 0.1)',
  },
  {
    title: '最土豪',
    icon: rich,
    type: 'rich',
    backgroundColor: 'rgba(80, 162, 243, 0.1)',
  },
  {
    title: '粉丝王',
    icon: fans,
    type: 'fans',
    backgroundColor: 'rgba(253, 111, 154, 0.1)',
  },
  {
    title: '人气王',
    icon: popular,
    type: 'popular',
    backgroundColor: 'rgba(245, 41, 41, 0.1)',
  },
]
</script>

<template>
  <div class="container">
    <dx-list :loading="loading" :pull-down-refresh="execute">
      <div class="p-1.5">
        <div class="text-xl font-semibold mb-2">
          我的收益
        </div>
        <div class="grid grid-cols-2 mb-3 text-base">
          <div class="flex-col-center">
            <div class="text-base3 mb-1.5">
              今日收益（金币）
            </div>
            <div class="text-2xl">
              {{ data.creator?.income_today ?? 0 }}
            </div>
          </div>
          <div class="flex-col-center">
            <div class="text-base3 mb-1.5">
              总收益（金币）
            </div>
            <div class="text-2xl">
              {{ data.creator?.income_total ?? 0 }}
            </div>
          </div>
        </div>
        <!-- 作品管理 -->
        <div class="work-item rounded p-1.5">
          <div class="mb-2 flex items-center">
            <dx-link to="/user/work" class="text-xl font-semibold">
              作品管理 <van-icon name="arrow" />
            </dx-link>
            <dx-link to="/my/level" class="text-sm text-base3 ml-auto" :style="{ color: data.creator?.tip_color }">
              {{ data.creator?.tip }} <van-icon name="arrow" />
            </dx-link>
          </div>
          <div class="grid grid-cols-3">
            <div class="flex-col-center">
              <div class="text-base3 mb-1.5">
                已发布
              </div>
              <div class="text-2xl">
                {{ data.works?.item?.release?.num ?? 0 }}
              </div>
            </div>
            <div class="flex-col-center">
              <div class="text-base3 mb-1.5">
                待审核
              </div>
              <div class="text-2xl">
                {{ data.works?.item?.submit?.num ?? 0 }}
              </div>
            </div>
            <div class="flex-col-center">
              <div class="text-base3 mb-1.5">
                未通过
              </div>
              <div class="text-2xl">
                {{ data.works?.item?.reject?.num ?? 0 }}
              </div>
            </div>
          </div>
        </div>

        <!-- 认证 -->
        <div class="grid grid-cols-2 gap-1  text-center mt-2 text-sm mb-2">
          <div class="creator-item py-1.5 rounded">
            <div>已有{{ $Utils.formatNumber(data.creator?.num) }}人加入创作中心</div>
            <div class="text-base3 my-1">
              加入创作者认证联盟
            </div>
            <div class="flex justify-center ">
              <div class="relative">
                <div
                  v-for="(item,) in data.creator?.avatar"
                  :key="item"
                  :style="{ marginLeft: `-0.3rem` }"
                  class="relative z-auto size-3 float-left avatar-item"
                >
                  <dx-image class="rounded-full" :src="item" />
                </div>
              </div>
            </div>
          </div>
          <div v-if="user.club_id" class="club-item py-1.5 rounded">
            <div>已有{{ $Utils.formatNumber(data.club?.num) }}人</div>
            <div class="text-base3 my-1">
              {{ data.club?.desc }}
            </div>
            <span v-if="data.club?.status === 0" class="text-default">
              粉丝团审核中
            </span>
            <dx-link v-else :to="`/user/edit-club?id=${user.club_id}`" class="text-default">
              查看粉丝团 <van-icon name="arrow" />
            </dx-link>
          </div>
          <div v-else class="club-item py-1.5 rounded">
            <div>已有{{ $Utils.formatNumber(data.club?.num) }}人</div>
            <div class="text-base3 my-1">
              {{ data.club?.text }}
            </div>
            <div class="text-default" @click="createClub">
              创建粉丝团 <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <!-- 排行榜 -->
        <rank-list />

        <!-- 各种榜单 -->
        <div class="grid grid-cols-5 mb-2">
          <dx-link
            v-for="item in ranks"
            :key="item.title"
            :to="`/user/rank?type=${item.type}&title=${item.title}`"
            class="flex-col-center"
          >
            <div class="size-[36px] rounded-full p-[6px] mb-0.5" :style="{ backgroundColor: item.backgroundColor }">
              <img :src="item.icon" alt="icon">
            </div>
            <span>{{ item.title }}</span>
          </dx-link>
        </div>
        <div class="mb-1 flex items-center">
          <div class="text-xl font-semibold">
            创作攻略
          </div>
        </div>
        <div class="grid grid-cols-2 gap-1 text-normal mb-2">
          <dx-link
            v-for="(item, index) in data.raiders"
            :key="index"
            :to="item.url"
            external
            target="__blank"
            :class="[index === 0 ? 'skill-item' : 'creator-item']"
            class="flex-col-center py-2.5 rounded"
          >
            <div class="text-base3 ">
              {{ item.title }}
            </div>
          </dx-link>
        </div>

        <div class="mb-1 flex items-center">
          <div class="text-xl font-semibold">
            汤精阁出品
          </div>
        </div>
        <div class="grid grid-cols-2 gap-1 text-normal">
          <dx-link
            v-for="(item, index) in data.article"
            :key="index"
            :to="`/webview?url=${item.url}&title=${item.title}`"
            class="flex-col-center rounded-sm"
          >
            <div>
              <dx-image :src="item.cover" />
            </div>
          </dx-link>
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="postcss" scoped>
.work-item {
  background: linear-gradient(to right, #47252a, #27262b, #27262b, #503852);
}

.avatar-item {
  top: 0;
  border: 1px solid #fff;
  border-radius: 50%;
}

.creator-item {
  background: linear-gradient(-45deg, #433266, #27262b, #27262b,  #353665);
}
.club-item {
  background: linear-gradient(-45deg, #71532f, #27262b, #27262b,  #594b19);
}

.skill-item {
  background: linear-gradient(-45deg, #782f15, #27262b, #27262b,  #782f15);
}
</style>
