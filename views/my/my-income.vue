<script setup lang="ts">
import type { IncomeItem as IncomeItemType } from '~/types'
import IncomeItem from '~/components/pages/my/income-item.vue'

const __ = useNuxtApp()
const tabList = [
  { title: '视频收益', component: IncomeItem, api: '/api/videoincome/videoProfit' },
  { title: '贴文收益', component: IncomeItem, api: '/api/videoincome/postProfit' },
  { title: '推广收益', component: IncomeItem, api: '/api/proxy/userMoney' },
]
const { key, activeTab } = useKeepAlive({

})
const showWithdraw = ref(false)
const profit = ref<IncomeItemType>()

function toWithdraw(data: IncomeItemType) {
  profit.value = data
  showWithdraw.value = true
}

function execute() {}
</script>

<template>
  <div v-if="key" class="container">
    <van-nav-bar
      class="my-nav-bar"
      title="收益明细"
      right-text="提现记录"
      :border="false"
      left-arrow
      @click-left="__.$Back"
      @click-right="__.$NavigateTo('/my/withdraw-record')"
    />
    <dx-tabs
      v-model:active="activeTab"
      class="first-no-padding"
      theme="line"
      static
      gap="18px"
    >
      <van-tab v-for="(item, index) in tabList" :key="index" :title="item.title">
        <component :is="item.component" :api="item.api" @withdraw="toWithdraw" />
      </van-tab>
    </dx-tabs>
  </div>

  <withdraw-popup-my
    v-model:show="showWithdraw"
    :type="5"
    :data="profit"
    @success="execute"
  />
</template>

<style lang="less" scoped>
</style>
