<script setup lang="ts">
import type {IncomeItem} from "@types";


interface TabItem {
  title: string
  status: 'release' | 'verify' | 'refuse'
  props: {
    isLink: boolean
  }
}

const tabs: TabItem[] = [
  { title: '发布成功', status: 'release', props: { isLink: true } },
  { title: '审核中', status: 'verify', props: { isLink: false } },
  { title: '未通过', status: 'refuse', props: { isLink: false } },
]

const profit = ref<IncomeItem>()
const { data, execute } = useMyFetch<{income: IncomeItem}>({
  api: '/api/videoincome/postProfit',
  immediate: true,
  success(){
    profit.value = data.value?.income
  }
})
const showWithdraw = ref(false)

const { key, activeTab } = useKeepAlive(
{
  reset() {
  activeTab.value = 0
},

  active() {
    execute()
  }
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div class="my-post-top">
        <div class="flex justify-between items-center">
          <div class="flex items-center"><span>钱包余额：</span><span class="text-3xl text-myellow">{{profit?.post_coins}}</span></div>
          <dx-button size="small" class="whitespace-nowrap !rounded-lg !px-2" @click="showWithdraw = true">立即提现</dx-button>
        </div>
      <div class="flex justify-between items-center mt-1">
        <div class="flex items-center"><span>累计收益：</span><span class="text-2xl text-[#ff7300]">{{profit?.total_post_coins}}</span></div>
        <dx-link to="/my/income?type=1" class="flex items-center justify-end">
          <span>收益明细</span>
          <nuxt-icon name="arrow-right"/>
        </dx-link>
      </div>
    </div>
    <dx-tabs v-model:active="activeTab" theme="line" class="dx-grid-1">
      <van-tab v-for="tab in tabs" :key="tab.status" :title="tab.title">
        <dx-hoc-list
          api="/api/community/my_post"
          :params="{ stat: tab.status }"
          fields="post"
        >
          <template #item="{ item }">
            <post-item :key="item.id" :item="item" :status="tab.status" v-bind="tab.props" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
  <withdraw-popup-my
    v-model:show="showWithdraw"
    :type="5"
    :data="profit"
    @success="execute"
  ></withdraw-popup-my>
</template>
<style lang="postcss" scoped>
.my-post-top{
  width: 343px;
  height: 101px;
  margin: 0 auto 15px;
  padding: 14px;
  box-sizing: border-box;
  background-image: url("~/assets/images/my/my_post_bg.png");
  background-size: 100% 100%;
  
}
</style>
