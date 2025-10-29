<script lang="ts" setup>
import type { ApiLike } from '~/types'
import iconAi from '~/assets/images/my/ai.png'
import iconBuy from '~/assets/images/my/buy.png'
import iconCollect from '~/assets/images/my/collect.png'
import iconPosts from '~/assets/images/my/posts.png'
import iconShare2 from '~/assets/images/my/share2.png'
import iconShare from '~/assets/images/my/share.png'
import iconVideo from '~/assets/images/my/video.png'

definePageMeta({
  pageTransition: {
    name: 'page',
    mode: 'out-in',
  },
})
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())
const { config } = storeToRefs(useGlobalStore())

const menuList = [
  { icon: iconBuy, title: '我的购买', link: '/my/purchase' },
  { icon: iconVideo, title: '我的视频', link: '/my/video' },
  { icon: iconPosts, title: '我的帖子', link: '/my/post' },
  { icon: iconCollect, title: '我的收藏', link: '/my/like' },
  // { icon: iconDownload, title: '我的下载', link: '/my/download' },
  { icon: iconAi, title: '我的 AI', link: '/ai/record' },
  { icon: iconShare, title: '分享无限看', link: '/share/index' },
  { icon: iconShare2, title: '分享邀请', link: '/my/proxy' },
]
const moreList = [
  { icon: 'user-history', title: '观看历史', link: 'my/watched' },
  { icon: 'user-notice', title: '消息中心', link: '/my/notice' },
  { icon: 'user-creator', title: '加入创作者', link: '/my/creation' },
  { icon: 'user-service', title: '在线客服', link: '/my/issues' },
  { icon: 'user-group', title: '官方聊骚群', key: 'group', link: '' },
  { icon: 'user-app', title: '应用中心', link: '/my/app-center' },
  { icon: 'user-app', title: '我的观影券', link: '/my/ticket' },
  { icon: 'user-idea', title: '意见反馈', link: '/my/feedback' },
  // { icon: 'user-update', title: '版本更新', link: '' },
]

const { loading, execute: refresh } = useMyFetch({
  api: __.$Store.user.info as unknown as ApiLike,
})

function handleClick(key?: string) {
  if (key === 'group') {
    return __.$Utils.onWinOpen(config.value.tg)
  }
}
// get Vip
function getVip(vip: number) {
  return config.value.vip_level.find(it => it.level === Number(vip))?.title || ''
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list :loading="loading" :pull-down-refresh="refresh">
        <div class="flex items-center justify-end pl-2.2 pb-[7.5px]">
          <dx-link class="text-white" to="/my/info">
            <img class="w-[26px]" src="~/assets/image-icons/setting.png" alt="">
          </dx-link>
        </div>
        <div class="flex items-center justify-between pl-2.1">
          <dx-link :to="`/user?uuid=${user.uid}`" class="flex-0 text-center flex-col-center">
            <div class="flex-center relative !size-[60px]">
              <dx-image class="!size-[60px]" round :src="user.avatar_url" />
            </div>
          </dx-link>
          <div class="flex-1 ml-1 btn-group">
            <div class="text-2xl font-bold text-white" @click.stop.prevent>
              {{ user.nickname }}
              <dx-link v-if="!user.username" to="/login" class="text-sm ml-1">
                登录/注册
                <van-icon name="arrow" />
              </dx-link>
              <dx-link v-if="user.vip" to="/my/vip" class="text-sm ml-1">
                升级会员
                <van-icon name="arrow" />
              </dx-link>
            </div>
            <div class="text-normal text-base3 mt-0.5">
              ID: {{ user.uid }}

              <span v-if="getVip(user?.vip_level)" class="vip_type">
                {{ getVip(user?.vip_level) }}
              </span>
            </div>
          </div>
        </div>
        <div class="pb-2">
          <div class="my-2.5 flex justify-between text-sm px-[8px]">
            <dx-link :to="`/user/fans?uid=${user.uid}`" class="flex flex-col items-center justify-center border-item min-w-[60px]">
              <span class="text-2xl font-medium number">{{ user.fans_count }}</span>
              <span class="text-base6">粉丝</span>
            </dx-link>
            <dx-link :to="`/user/follow?uid=${user.uid}`" class="flex flex-col items-center justify-center border-item min-w-[60px]">
              <span class="text-2xl font-medium number">{{ user.followed_count }}</span>
              <span class="text-base6">关注</span>
            </dx-link>
            <div class="flex flex-col items-center justify-center min-w-[60px]">
              <span class="text-2xl font-medium number">{{ user.likes_count }}</span>
              <span class="text-base6">获赞</span>
            </div>
          </div>

          <div class="vip-banner flex">
            <dx-link class="banner-item vip relative" to="/my/vip">
              <!-- <div v-if="user.is_vip" class="absolute bottom-[9px]">
                {{ getVip(user?.vip_level) }}
              </div> -->
              <div v-if="user.is_vip">
                <p class="text-base text-[var(--vip-active-color)] mb-0.5">
                  立即续费
                </p>
                <p class="text-tiny text-[#dddddd]">
                  到期时间:{{ user.expired_str.split(' ')[0] }}
                </p>
              </div>
              <div v-else>
                <p class="text-base text-[var(--vip-active-color)] mb-0.5">
                  请前往开通会员
                </p>
                <p class="text-tiny text-[#dddddd]">
                  享无限看片，购片折扣等权益
                </p>
              </div>
            </dx-link>
            <dx-link class="banner-item coin relative" to="/my/recharge">
              <div class="text-base text-[#f80] font-medium absolute bottom-[9px] left-[10px] w-[140px]">
                当前余额：{{ user?.coins }}
              </div>
            </dx-link>
          </div>

          <!-- 常用功能 -->
          <div class="rounded menu-list">
            <div class="grid grid-cols-4 gap-x-1 gap-y-2 text-xl">
              <dx-link
                v-for="(item, index) in menuList"
                :key="`${item.link}-${index}`"
                class="flex-col-center"
                :to="item.link"
              >
                <img class="menu-link" :src="item.icon" alt="">
                <h3 class="text-sm"> {{ item.title }} </h3>
              </dx-link>
            </div>
          </div>
          <!-- 更多功能 -->
          <div class="rounded more-list text-normal text-base6">
            <template v-for="(item, index) in moreList" :key="`${item.link}-${index}`">
              <dx-link v-if="item.link" class="more-item flex items-center justify-between" :to="item.link">
                <div class="flex-center">
                  <nuxt-icon :name="item.icon" :filled="true" class="text-2xl" />
                  <h3 class="text-sm ml-[8px]">{{ item.title }}</h3>
                </div>
                <nuxt-icon name="arrow-right" class="text-2xl" />
              </dx-link>
              <div v-else class="more-item flex items-center justify-between" @click="handleClick(item.key)">
                <div class="flex-center">
                  <nuxt-icon :name="item.icon" :filled="true" class="text-2xl" />
                  <h3 class="text-sm ml-[8px]">{{ item.title }}</h3>
                </div>
                <nuxt-icon name="arrow-right" class="text-2xl" />
              </div>
            </template>
          </div>
        </div>
      </dx-list>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  background: #181920;
  padding: 16px;

  .scroll-container {

    .btn-group {
      line-height: 24px;

      .vip_type {
        color: var(--dx-base12-color);
        font-size: 9px;
        padding: 1px 6px;
        border-radius: 16px;
        margin-left: 12px;
        background-image: linear-gradient(to left, #41efff, #f48dff);
      }
    }
  }
}
.vip-banner {
  margin-bottom: 11.5px;

  .banner-item {
    flex: 1;
    height: 85px;
    border-radius: 8px;
    padding: 39.5px 10px 0 10px;
    background-size: cover;
    background-repeat: no-repeat;
  }

  .vip {
    background-image: url("~/assets/images/my/vip-bg.png");
  }

  .coin {
    margin-left: 13px;
    background-image: url("~/assets/images/my/coin-bg.png");
  }
}

.menu-list {
  background: var(--bg-label);
  padding: 15px 13px;
  margin-bottom: 11.5px;

  .menu-link {
    width: 20px;
    margin-bottom: 8.5px;

    h3 {
      line-height: 17px;
    }
  }
}

.more-list {
  padding: 12px;
  background: var(--bg-label);

  .more-item {
    height: 22px;
    margin-bottom: 20px;
  }
}
</style>
