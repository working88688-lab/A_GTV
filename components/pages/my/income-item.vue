<script lang="ts" setup>
import type { IncomeType, PromotionIncomeItem } from '~/types/my-type'

const props = withDefaults(
  defineProps<{
    api: string
  }>(),
  {
    api: '',
  },
)
const emit = defineEmits(['withdraw'])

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
  api: props.api,
  params: { },
  immediate: true,
  success: (res) => {
    income.value = res.data.income
  },
})

function toWithdraw() {
  emit('withdraw', income.value)
}
</script>

<template>
  <dx-list
    v-if="props.api"
    :loading="loading"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :pull-down-refresh="refresh"
  >
    <div v-if="income" class="card-box flex flex-col justify-between m-2.2 px-[17.5px] px-2.2">
      <div class="flex item-center justify-between pb-1.5 border-bottom">
        <div class="flex-center">
          <img class="size-[66.5px] mr-1.5" src="~/assets/images/my/gold.png" alt="">
          <div class="leading-snug">
            <h3 class="text-normal">
              收入余额
            </h3>
            <p class="text-[24px] text-myellow">
              {{ income.tui_coins }}
            </p>
          </div>
        </div>
        <van-button
          class="tx-btn"
          type="primary"
          round
          size="small"
          @click="toWithdraw"
        >
          立即提现
        </van-button>
      </div>
      <div class="flex item-center justify-between">
        <div class="flex-center">
          <h3>今日收入：</h3>
          <p class="text-myellow text-2xl font-medium">
            {{ income.today_tui_coins }}
          </p>
        </div>
        <div class="flex-center">
          <h3>累计收入：</h3>
          <p>{{ income.total_tui_coins }}</p>
        </div>
      </div>
    </div>
    <div class="bg-base10 mx-1.5 px-1.5 rounded-[7px]">
      <div v-for="item in listData" :key="item.nickname" class="py-2 flex items-center justify-between border-bottom">
        <div>
          <div class="text-normal text-base3">
            {{ item.nickname }}
          </div>
          <div class="text-base text-base8 mt-1">
            {{ item.create_str }}
          </div>
        </div>
        <div class="text-normal text-myellow">
          +{{ item.amount }}
        </div>
      </div>
    </div>
  </dx-list>
</template>

<style lang="less" scoped>
.card-box {
  height: 4.146rem;
  background: url('~/assets/images/my/tuiguang_shouyi_bg.png') no-repeat;
  background-size: 100% 100%;
  padding: 0.73rem 0.4rem 0.506rem 0.74rem;

  line-height: 1;

  .tx-btn {
    padding: 6px 21.3px;
    border: none;
    background-image: linear-gradient(to bottom, #36f, #4e3af9);

    :deep(.van-button__text) {
      font-size: 14px;
      font-weight: 500;
    }
  }
}

.border-bottom {
  border-bottom: 1px solid #383a47;
}
</style>
