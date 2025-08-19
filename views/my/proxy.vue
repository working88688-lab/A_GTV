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
}

const __ = useNuxtApp()
const { config } = storeToRefs(useGlobalStore())

const { value: withdrawLayer, open: showWithdraw } = useBoolean()
const { data } = useMyFetch<ProxyData>({
  api: 'api/proxy/index',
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
    <van-nav-bar
      title="代理赚钱"
      :border="false"
      left-arrow
      @click-right="__.$NavigateTo('/share/index')"
      @click-left="$router.back"
    >
      <template #right>
        <span class="font-bold text-morange">开始代理</span>
      </template>
    </van-nav-bar>
    <div class="scroll-container !overflow-auto">
      <div class="header h-24 overflow-auto">
        <div class="flex-col-center mx-2 mt-6 rounded-sm bg-[#404040] py-3 shadow-md">
          <div class="mb-1 flex items-center justify-between gap-12">
            <div class="text-center">
              <div class="text-sm">
                总业绩
              </div>
              <div class="mt-0.5 text-3xl text-primary">
                {{ data.proxy_total || '0.00' }}
              </div>
            </div>
            <div class="text-center">
              <div class="text-sm">
                总收益
              </div>
              <div class="mt-0.5 text-3xl text-primary">
                {{ data.proxy_total_amount || '0.00' }}
              </div>
            </div>
          </div>
          <dx-button class="!h-3.5 !w-12" @click="_showWithdraw">
            现金提现
          </dx-button>
        </div>
      </div>
      <div class="mx-2 mt-3">
        <dx-link :to="`/webview?url=${config.config.agent_url}&title=代理规则`">
          <img
            class="!h-auto !max-w-full rounded-sm"
            src="~/assets/images/recharge/makeMoneyAd.jpg"
            alt=""
          >
        </dx-link>

        <div class="mt-2 grid grid-cols-3 rounded-md bg-[#404040] p-2">
          <div class="text-center">
            <div class="text-sm text-base4">
              当月收益(元)
            </div>
            <div class="my-1 text-2xl font-bold">
              {{ data.month_total_amount }}
            </div>
          </div>
          <div class="text-center">
            <div class="text-sm text-base4">
              当月业绩(元)
            </div>
            <div class="my-1 text-2xl font-bold">
              {{ data.month_proxy_total }}
            </div>
          </div>
          <div class="text-center">
            <div class="text-sm text-base4">
              当月推广人数
            </div>
            <div class="my-1 text-2xl font-bold">
              {{ data.invite_num }}
            </div>
          </div>
        </div>

        <h2 class="mt-1 text-center text-2xl">
          推广人数统计
        </h2>

        <div class="mt-1 grid grid-cols-4 rounded-md bg-[#404040] p-2">
          <div class="text-center">
            <div class="text-2xl font-bold">
              {{ data.proxy_data?.level_1 ?? 0 }}
            </div>
            <div class="my-1 text-sm text-base4">
              一级推广
            </div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">
              {{ data.proxy_data?.level_2 ?? 0 }}
            </div>
            <div class="my-1 text-sm text-base4">
              二级推广
            </div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">
              {{ data.proxy_data?.level_3 ?? 0 }}
            </div>
            <div class="my-1 text-sm text-base4">
              三级推广
            </div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold">
              {{ data.proxy_data?.level_4 ?? 0 }}
            </div>
            <div class="my-1 text-sm text-base4">
              四级推广
            </div>
          </div>
        </div>
        <h2 class="mt-1 text-center text-2xl">
          业绩明细
        </h2>

        <div class="mb-2 mt-1 rounded-md bg-[#404040] p-2">
          <div v-for="(item, index) in data.lists" :key="index" class="flex items-center justify-between">
            <div class="flex-1 text-left">
              {{ item.from_name }}
            </div>
            <div class="flex-1 text-center">
              {{ item.amount }}
            </div>
            <div class="flex-1 text-right">
              {{ item.descp }}
            </div>
          </div>
          <div v-if="data.lists?.length === 0" class="text-center">
            暂无代理数据
          </div>
        </div>
      </div>
    </div>
    <withdraw-popup v-model:show="withdrawLayer" :type="2" />
  </div>
</template>

<style lang="postcss" scoped>
.header {
  background: top / contain no-repeat url(~/assets/images/recharge/makeMoneyBg.png);
}
</style>
