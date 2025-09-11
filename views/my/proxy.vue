<script setup lang="ts">
interface ProxyData {
  proxy_total: string
  proxy_total_amount: string
  month_total_amount: string
  month_proxy_total: string
  invite_num: number
  proxy_data: {
    level_1: number
    level_2: number
    level_3: number
    level_4: number
  }
  lists: Array<{
    from_name: string
    amount: number
    descp: string
  }>

  total_invited_num: number
  total_invited_reg_num: number
  total_tui_coins: number
}

const __ = useNuxtApp()
const { config } = storeToRefs(useGlobalStore())

const { value: withdrawLayer, open: showWithdraw } = useBoolean()
const { data } = useGtvFetch<ProxyData>({
  api: 'api/users/yqzq',
  immediate: true,
})

function _showWithdraw() {
  if (__.$Store.user.u.phone) {
    return showWithdraw()
  }
  const route = useRoute()
  __.$NavigateTo(`/login?redirect=${route.fullPath}`)
}
</script>

<template>
  <div class="container">
    <dx-list>
      <div class="invite-info">
        <div class="text-xl font-bold">我的邀请</div>
        <div class="text-sm text-[#666666] mt-[7.5px]">
          好友开通VIP立即获得
          <span class="text-[#e8640a]">30%充值收益</span>
        </div>
        <!-- info -->
        <div class="flex items-center justify-between">
          <div class="flex-1 py-2.5 flex-col-center">
            <div class="text-4xl font-bold">
              {{ data?.total_invited_num || 0 }}
            </div>
            <div class="text-sm text-base6">
              成功邀请数量
            </div>
          </div>
          <div class="flex-1 py-2.5 flex-col-center">
            <div class="text-4xl font-bold">
              {{ data?.total_invited_reg_num || 0 }}
            </div>
            <div class="text-sm text-base6">
              注册用户数
            </div>
          </div>
          <div class="flex-1 py-2.5 flex-col-center">
            <div class="text-4xl font-bold">
              {{ data?.total_tui_coins || 0 }}
            </div>
            <div class="text-sm text-base6">
              累计收入
            </div>
          </div>
        </div>
        
        <!-- btn -->
        <div class="flex-center gap-1">
          <dx-link class="flex1" to="/my/promotion-income">
            <img class="w-full" src="~/assets/images/recharge/tuiguang_shouyi.png" alt="">
          </dx-link>
          <dx-link class="flex1" to="/share/records">
            <img class="w-full" src="~/assets/images/recharge/tuiguang_jilu.png" alt="">
          </dx-link>
          <dx-link class="flex1" to="/share/index">
            <img class="w-full" src="~/assets/images/recharge/tuiguang_to.png" alt="">
          </dx-link>
        </div>
      </div>

        <!-- 为什么选我们 -->
        <div class="mt-5">
          <img class="h-3 mx-auto mb-5" src="~/assets/images/recharge/tuiguang_title_icon.png" alt="">
          <div class="flex flex-wrap px-2.5 justify-between">
            <img class="w-[160px] mb-2.5" src="~/assets/images/recharge/tuiguang_1.png" alt="">
            <img class="w-[160px] mb-2.5" src="~/assets/images/recharge/tuiguang_2.png" alt="">
            <img class="w-[160px] mb-2.5" src="~/assets/images/recharge/tuiguang_3.png" alt="">
            <img class="w-[160px] mb-2.5" src="~/assets/images/recharge/tuiguang_4.png" alt="">
          </div>
        </div>
    </dx-list>
    <withdraw-popup v-model:show="withdrawLayer" :type="2" />
  </div>
</template>

<style lang="less" scoped>
.container {
  width: 100%;
  color: #1a1a1a;

  :deep(.van-pull-refresh) {
    padding-top: 7.7rem;
    background: url('~/assets/images/recharge/tuiguang-bg.png') no-repeat;
    background-position: top;
    background-size: 100%;
  }
}

.invite-info {
  width: 9.36rem;
  border-radius: 0.266rem;
  background: #ffffff;
  margin: 0 auto;
  padding: 0.32rem;
}
</style>
