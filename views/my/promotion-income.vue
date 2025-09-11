<script setup lang="ts">
import type { IncomeType, PromotionIncomeItem } from '~/types/my-type';

const __ = useNuxtApp()
const income = ref<IncomeType>()

const {
  listData,
  loading,
  isEmpty,
  isEnd,
  execute,
  reset,
  refresh,
} = useFetchGtvList<PromotionIncomeItem>({
  api: '/api/proxy/userMoney',
  params: { },
  success: (res) => {
    income.value = res.data.income
  }
})

onMounted(() => {
  execute()
})
</script>

<template>
  <div class="container">
    <van-nav-bar
      class="my-nav-bar"
      title="推广收益"
      right-text="提现记录"
      :border="false"
      left-arrow
      @click-left="__.$Back"
      @click-right="__.$NavigateTo('/')"
    />
    <dx-list
      :loading="loading"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <div v-if="income" class="card-box flex flex-col justify-between m-2.1">
        <div>
          <div class="text-[34px] text-base3">{{ income.tui_coins }}</div>
          <div class="text-sm text-base8 mt-0.5">收入余额</div>
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-2xl text-base3">{{ income.total_tui_coins }}</div>
            <div class="text-sm text-base8 mt-0.5">累计收入</div>
          </div>
          <div>
            <div class="text-2xl text-base3">{{ income.today_tui_coins }}</div>
            <div class="text-sm text-base8 mt-0.5">今日收入</div>
          </div>
          <div class="tx-btn flex-center">
            去提现
            <nuxt-icon name="arrow-right"></nuxt-icon>
          </div>
        </div>
      </div>
      <div class="bg-base10 mx-1.5 px-1.5 rounded-[7px]">
        <div v-for="item in listData" class="py-2 flex items-center justify-between border-bottom">
          <div>
            <div class="text-normal text-base3">{{ item.nickname }}</div>
            <div class="text-base text-base8 mt-1">{{ item.create_str }}</div>
          </div>
          <div class="text-normal text-myellow">+{{ item.amount }}</div>
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.card-box {
  height: 4.146rem;
  background: url('~/assets/images/my/tuiguang_shouyi_bg.png') no-repeat;
  background-size: 100% 100%;
  padding: 0.73rem 0.4rem 0.506rem 0.74rem;

  line-height: 1;

  .tx-btn {
    width: 2.133rem;
    height: 0.8rem;
    border-radius: 0.4rem;
    background: linear-gradient(to right, #f4b66d, #fbd8a8);
    color: #252434;
    font-size: 0.346rem;
  }
}

.border-bottom {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
</style>