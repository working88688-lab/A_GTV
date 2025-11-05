<script lang="ts" setup>
import type { IncomeItem } from '~/types'
import type { PromotionIncomeItem } from '~/types/my-type'
import { IncomeType } from '~/types'

const props = withDefaults(
  defineProps<{
    api: string
    type: IncomeType
  }>(),
  {
    api: '',
    type: IncomeType.Video,
  },
)
const emit = defineEmits(['withdraw'])

const showWithdraw = ref(false)
const income = ref<IncomeItem>()

const keys = {
  [IncomeType.Video]: {
    coins: 'score',
    today: 'today_score',
    total: 'score_total',
  },
  [IncomeType.Post]: {
    coins: 'post_coins',
    today: 'today_post_coins',
    total: 'total_post_coins',
  },
  [IncomeType.Proxy]: {
    coins: 'tui_coins',
    today: 'today_tui_coins',
    total: 'total_tui_coins',
  },
}
const dataKey = computed(() => {
  return keys[props.type]
})

const {
  listData,
  loading,
  isEmpty,
  isEnd,
  execute,
  reset,
  refresh,
} = useFetchList<PromotionIncomeItem>({
  api: props.api,
  params: { },
  immediate: true,
  success: (res) => {
    income.value = res.data.income
  },
})

function toWithdraw() {
  showWithdraw.value = true
}
</script>

<template>
  <dx-list
    v-if="props.api"
    :loading="loading"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :pull-down-refresh="refresh"
    :pullup="execute"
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
              {{ income[dataKey?.coins] }}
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
            {{ income[dataKey?.today] }}
          </p>
        </div>
        <div class="flex-center">
          <h3>累计收入：</h3>
          <p>{{ income[dataKey?.total] }}</p>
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

  <withdraw-popup-my
    v-model:show="showWithdraw"
    :type="5"
    :data="income"
    @success="execute"
  />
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
