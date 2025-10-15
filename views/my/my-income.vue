<script setup lang="ts">
import IncomeItem from '~/components/pages/my/income-item.vue'
import { IncomeType } from '~/types'

const __ = useNuxtApp()
const route = useRoute()
const tabList = [
  { title: '视频收益', component: IncomeItem, type: IncomeType.Video, api: '/api/videoincome/videoProfit' },
  { title: '贴文收益', component: IncomeItem, type: IncomeType.Post, api: '/api/videoincome/postProfit' },
  { title: '推广收益', component: IncomeItem, type: IncomeType.Proxy, api: '/api/proxy/userMoney' },
]
const { key, activeTab } = useKeepAlive({
  active() {
    activeTab.value = Number(route.query.type || 0)
  },
})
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
        <component :is="item.component" :api="item.api" :type="item.type" />
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped>
</style>
