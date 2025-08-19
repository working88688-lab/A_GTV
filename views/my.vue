<script lang="ts" setup>
import type { ApiLike } from '~/types'

definePageMeta({
  pageTransition: {
    name: 'page',
    mode: 'out-in',
  },
})
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())
const { config } = storeToRefs(useGlobalStore())

const { value: codeLayer, open: showCodeLayer } = useBoolean()
const { value: inviteLayer, open: showInviteLayer } = useBoolean()

const { value: showCredentials, open: openCredentials } = useBoolean()

const { loading, execute: refresh } = useMyFetch({
  api: __.$Store.user.info as unknown as ApiLike,
})

function _inviteLayer() {
  if (user.value.invited_by) {
    return __.$Toast('已经填写过邀请码了～')
  }
  showInviteLayer()
}

const { onTip } = useAndroid()

const apiReceive = __.$Api.createApi({
  url: 'api/activity/receive',
  // axiosConfig: {
  //   throwError: false
  // }
})

const router = useRouter()

async function receive() {
  try {
    const res = await apiReceive({})
    __.$Toast(res.msg)
  }
  catch (error) {
    __.$Alert({
      message: error?.msg ?? '请开通活动指定会员',
      confirmButtonText: '前往开通',
      showCancelButton: true,
    }).then(() => {
      router.push('/my/recharge?type=0')
    }).catch(() => {})
  }
}

onMounted(() => {
  openCredentials()
})
</script>

<template>
  <div class="container">
    <div class="flex items-center h-5 px-1">
      <dx-link class="ml-auto text-white" to="/my/notice">
        <van-icon name="chat-o" size="0.6rem" />
      </dx-link>
      <dx-link class="ml-2.5 text-white" to="/my/info">
        <van-icon name="setting-o" size="0.6rem" />
      </dx-link>
    </div>
    <div class="scroll-container">
      <dx-list :loading="loading" :pull-down-refresh="refresh">
        <div class="flex items-center justify-between">
          <dx-link to="/my/info" class="flex-0 mx-auto text-center flex-col-center">
            <div class="flex-center relative !size-[64px]">
              <dx-vip-icon class="thum_border" :value="user.vip_level" />
              <dx-image class="!size-[64px]" round :src="user.thumb" />
            </div>
            <div class="mt-1">
              <div class="text-2xl font-bold text-white" @click.stop.prevent>
                {{ user.nickname }}
                <dx-link v-if="!user.phone" to="/login" class="text-sm ml-1">
                  登录/注册
                  <van-icon name="arrow" />
                </dx-link>
                <dx-link v-if="user.vip" to="/my/upgrade" class="text-sm ml-1">
                  升级会员
                  <van-icon name="arrow" />
                </dx-link>
              </div>
              <div class="text-default">
                ID: {{ user.aff }}
              </div>
            </div>
          </dx-link>
        </div>
        <div class="px-1 pb-2">
          <div class="my-2 grid grid-cols-3 text-normal">
            <dx-link :to="`/user/fans?uuid=${user.uuid}`" class="flex flex-col items-center justify-center border-item">
              <span class="text-2xl font-medium">{{ user.followed }}</span>
              <span class="text-base3">粉丝</span>
            </dx-link>
            <dx-link :to="`/user/follow?uuid=${user.uuid}`" class="flex flex-col items-center justify-center border-item">
              <span class="text-2xl font-medium">{{ user.fans_count }}</span>
              <span class="text-base3">关注</span>
            </dx-link>
            <div class="flex flex-col items-center justify-center">
              <span class="text-2xl font-medium">{{ user.fabulous_count }}</span>
              <span class="text-base3">获赞</span>
            </div>
          </div>

          <div class="vip-banner">
            <van-cell
              v-if="user.vip"
              class="mb-1.5 rounded"
              to="/my/recharge?type=0"
              is-link
            >
              <template #title>
                <div class="flex items-center text-base">
                  <img class="!w-[55px]" src="~/assets/images/user/vip.png" alt="">
                </div>
              </template>
            </van-cell>
            <dx-link
              v-else
              to="/my/recharge?type=0"
              class="mb-1 flex h-7 items-center justify-between rounded p-1.5"
            >
              <div class="flex items-center text-base">
                <img class="!w-[55px]" src="~/assets/images/user/vip.png" alt="">
              </div>

              <dx-button color="transparent" class="!h-[36px] w-[64px] flex-shrink-0 !p-0">
                <img class="w-full" src="~/assets/images/user/btn-vip.png" alt="">
              </dx-button>
            </dx-link>
          </div>

          <div class="grid grid-cols-3 gap-1">
            <div class="rounded bg-base1 pl-[6px] py-1 middle-item">
              <dx-link class="flex" to="/my/purse">
                <div>
                  <div class="mb-0.5 text-normal font-medium">
                    汤币充值
                  </div>
                  <div class="text-mini text-myellow">
                    金额：{{ user.coins }}
                  </div>
                </div>
                <img class="item-link" src="~/assets/images/user/wallet.png" alt="">
              </dx-link>
            </div>
            <div class="rounded bg-base1 pl-[6px] py-1 middle-item">
              <dx-link class="flex" to="/share/index">
                <div>
                  <div class="mb-0.5 text-normal font-medium">
                    分享邀请
                  </div>
                  <div class="text-mini text-[#b3b3b3]">
                    邀请领红包
                  </div>
                </div>
                <img class="item-link" src="~/assets/images/user/share.png" alt="">
              </dx-link>
            </div>
            <div class="rounded bg-base1 pl-[6px] py-1 middle-item">
              <dx-link class="flex" to="/my/proxy">
                <div>
                  <div class="mb-0.5 text-normal font-medium">
                    代理推广
                  </div>
                  <div class="text-mini text-[#b3b3b3]">
                    全网最高分成
                  </div>
                </div>
                <img class="item-link" src="~/assets/images/user/proxy.png" alt="">
              </dx-link>
            </div>
          </div>
          <!-- 常用功能 -->
          <div class="my-1 rounded bg-base1 p-1.5 linear-background1">
            <div class="mb-2 text-default font-medium">
              常用功能
            </div>
            <div class="grid grid-cols-4 gap-x-1 gap-y-2 text-xl">
              <dx-link class="flex-col-center" to="/my/order">
                <img class="item-link2 mb-1" src="~/assets/images/user/dating.png" alt="">
                <div class="text-base">
                  我的订单
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/purchase">
                <img class="item-link2 mb-1" src="~/assets/images/user/buy.png" alt="">
                <div class="text-base">
                  我的购买
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/post">
                <img class="item-link2 mb-1" src="~/assets/images/user/topic.png" alt="">
                <div class="text-base">
                  我的圈子
                </div>
              </dx-link>
              <div class="flex-col-center" @click="onTip">
                <img class="item-link2 mb-1" src="~/assets/images/user/download.png" alt="">
                <div class="text-base">
                  下载缓存
                </div>
              </div>
              <dx-link class="flex-col-center" to="/my/like">
                <img class="item-link2 mb-1" src="~/assets/images/user/like.png" alt="">
                <div class="text-base">
                  我的喜欢
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/club">
                <img class="item-link2 mb-1" src="~/assets/images/user/fans.png" alt="">
                <div class="text-base">
                  粉丝团
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/blogger">
                <img class="item-link2 mb-1" src="~/assets/images/user/blog.png" alt="">
                <div class="text-base">
                  认证管理
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/watched">
                <img class="item-link2 mb-1" src="~/assets/images/user/record.png" alt="">
                <div class="text-base">
                  浏览记录
                </div>
              </dx-link>
            </div>
          </div>
          <!-- 入驻合作 -->
          <div class="my-1 rounded bg-base1 p-1.5">
            <div class="mb-2 text-default font-medium">
              入驻合作
            </div>
            <div class="grid grid-cols-4 gap-x-1 gap-y-2 text-xl">
              <dx-link class="flex-col-center" to="/my/creation">
                <img class="item-link2 mb-1" src="~/assets/images/user/publish.png" alt="">
                <div class="text-base">
                  创作中心
                </div>
              </dx-link>
              <!-- <dx-link class="flex-col-center" to="/dating/certify">
                <img class="item-link2 mb-1" src="~/assets/images/user/merchants.png" alt="">
                <div class="text-base">
                  商家管理
                </div>
              </dx-link> -->
              <dx-link class="flex-col-center" to="/dating/nude-certification">
                <img class="item-link2 mb-1" src="~/assets/images/user/nude.png" alt="">
                <div class="text-base">
                  裸聊管理
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/issues">
                <img class="item-link2 mb-1" src="~/assets/images/user/customer-service.png" alt="">
                <div class="text-base">
                  在线客服
                </div>
              </dx-link>
            </div>
          </div>
          <!-- 更多 -->
          <div class="my-1 rounded bg-base1 p-1.5 linear-background">
            <div class="mb-2 text-default font-medium">
              更多功能
            </div>
            <div class="grid grid-cols-4 gap-x-1 gap-y-2 text-xl">
              <dx-link class="flex-col-center" to="/my/notice">
                <img class="item-link2 mb-1" src="~/assets/images/user/message.png" alt="">
                <div class="text-base">
                  我的消息
                </div>
              </dx-link>
              <dx-link class="flex-col-center" to="/my/announcement">
                <img class="item-link2 mb-1" src="~/assets/images/user/announcement.png" alt="">
                <div class="text-base">
                  官方公告
                </div>
              </dx-link>
              <div class="flex-col-center" @click="() => __.$Utils.onWinOpen(config.config.official_group[0].url)">
                <img class="item-link2 mb-1" src="~/assets/images/user/official-group.png" alt="">
                <div class="text-base">
                  加入官方群
                </div>
              </div>
              <div class="flex-col-center" @click="_inviteLayer">
                <img class="item-link2 mb-1" src="~/assets/images/user/invite.png" alt="">
                <div class="text-base">
                  输入邀请码
                </div>
              </div>
              <div class="flex-col-center" @click="receive">
                <img class="item-link2 mb-1" src="~/assets/images/user/coin.png" alt="">
                <div class="text-base">
                  领金币
                </div>
              </div>
              <dx-link class="flex-col-center" to="/my/app-center">
                <img class="item-link2 mb-1" src="~/assets/images/user/applications.png" alt="">
                <div class="text-base">
                  应用中心
                </div>
              </dx-link>
              <div class="flex-col-center" @click="showCodeLayer">
                <img class="item-link2 mb-1" src="~/assets/images/user/exchange.png" alt="">
                <div class="text-base">
                  输入兑换码
                </div>
              </div>
              <div class="flex-col-center" @click="openCredentials">
                <img class="item-link2 mb-1" src="~/assets/images/user/certificate.png" alt="">
                <div class="text-base">
                  账号凭证
                </div>
              </div>
            </div>
          </div>
        </div>
      </dx-list>
    </div>
    <code-dialog v-model:show="codeLayer" />
    <code-dialog v-model:show="inviteLayer" :type="2" />

    <user-credentials v-model:show="showCredentials" />
  </div>
</template>

<style lang="postcss" scoped>
.container {
  background-image: url(~/assets/images/user/banner.png);
  background-position: top;
  background-size: 100% auto;
  background-repeat: no-repeat;
}
.vip-banner {
  background-image: url(~/assets/images/user/vip-banner.png);
  background-position: top;
  background-size: 100% auto;
  background-repeat: no-repeat;
}
.item-link {
  width: 41px;
  height: auto;
  position: absolute;
  right: 0;
  bottom: 0;

}
.item-link2 {
  width: 30px;
  height: 30px;
}

.thum_border {
  position: absolute;
  width: 78px;
  height: 78px;
  left: 0px;
  top: -7px;
}

.border-item {
  position: relative;

  &:after {
    position: absolute;
    display: block;
    content: '';
    height: 30px;
    width: 1px;
    background-color: rgba(255, 255, 255, 0.2);
    right: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}

.middle-item {
  position: relative;

  &:nth-child(1) {
    background-image: linear-gradient(135deg, #433266, #27262b, #27262b, #353665);
  }
  &:nth-child(2) {
    background-image: linear-gradient(135deg, #782f15, #27262b, #27262b, #782f15);
  }
  &:nth-child(3) {
    background-image: linear-gradient(135deg, #71532f, #27262b, #27262b, #594b19);
  }
}

.linear-background {
  background: linear-gradient(135deg, #1b1617, #ff013600, #291519);
}
.linear-background1 {
  background: linear-gradient(135deg, #291519, #ff013600, #1b1617);
}
</style>
