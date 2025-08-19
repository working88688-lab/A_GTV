<script setup lang="ts">
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())
const { value: withdrawLayer, open: showWithdraw } = useBoolean()
</script>

<template>
  <div class="container">
    <van-nav-bar
      title="钱包"
      :border="false"
      left-arrow
      @click-right="__.$NavigateTo('/my/consumptions')"
      @click-left="__.$Back"
    >
      <template #right>
        <span class="font-bold text-primary">消费明细</span>
      </template>
    </van-nav-bar>
    <div class="scroll-container">
      <dx-list>
        <div class="px-1">
          <div class="header rounded-md p-2 shadow-md">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-base">
                  账户余额
                  <van-icon name="arrow" />
                </div>
                <div class="mt-0.5 text-3xl text-morange">
                  {{ user.coins }}汤币
                </div>
              </div>
              <div class="mt-2 flex justify-end">
                <dx-button class="!h-4 !w-10 !text-xl" color="#fd5c18" @click="showWithdraw">
                  提现
                </dx-button>
              </div>
            </div>
            <div class="mt-4 flex items-center justify-around text-xl">
              <div>
                <div class="text-morange">
                  {{ user?.mv_income }}汤币
                </div>
                <div>视频汤币收益</div>
              </div>
              <div class="line" />
              <div>
                <div class="text-morange">
                  {{ user?.post_income }}汤币
                </div>
                <div>贴文汤币收益</div>
              </div>
            </div>
          </div>
          <h2 class="mb-1 mt-2 pl-1 text-xl">
            商城
          </h2>
          <div class="px-1">
            <van-cell is-link to="/my/recharge?type=0">
              <template #title>
                <div class="flex items-center">
                  <img class="!size-3" src="~/assets/images/user/iconActiveMember.png" alt="">
                  <span class="ml-1">充值会员</span>
                </div>
              </template>
            </van-cell>
            <van-cell is-link :border="false" to="/my/recharge?type=1">
              <template #title>
                <div class="flex items-center">
                  <img class="!size-3" src="~/assets/images/user/iconWalletGold.png" alt="">
                  <span class="ml-1">充值汤币</span>
                </div>
              </template>
            </van-cell>
          </div>
          <h2 class="mb-1 mt-2 pl-1 text-xl">
            活动
          </h2>
          <div class="px-1">
            <van-cell is-link @click="__.$NavigateTo('/my/proxy')">
              <template #title>
                <div class="flex items-center">
                  <img class="!size-3" src="~/assets/images/user/iconWalletCoin.png" alt="">
                  <span class="ml-1">全民赚钱</span>
                </div>
              </template>
            </van-cell>
            <van-cell is-link :border="false" @click="__.$NavigateTo('/share/index')">
              <template #title>
                <div class="flex items-center">
                  <img class="!size-3" src="~/assets/images/user/share.png" alt="">
                  <span class="ml-1">分享无限看</span>
                </div>
              </template>
            </van-cell>
          </div>
        </div>
      </dx-list>
    </div>
    <withdraw-popup v-model:show="withdrawLayer" />
  </div>
</template>

<style lang="less" scoped>
.line {
  width: 1px;
  height: 64px;
  background-color: var(--dx-title-color);
  transform: scale(0.5);
}
</style>
