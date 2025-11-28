<script setup lang="ts">
import type { UserInfo, VipItem } from '~/types'

const emit = defineEmits<{
  scroll: [e: number]
}>()
const __ = useNuxtApp()
const selectItem = ref<VipItem>()
const { value: payLayer, open: showPay } = useBoolean()
// const { value: withdrawLayer, open: showWithdraw } = useBoolean()
const { data, loading, execute, result } = useMyFetch<{
  user: UserInfo
  desc: string
  list: {
    online: VipItem[]
  }
}>({
  api: 'api/product/list',
  params: {
    type: 2,
    pay_type: 'online',
  },
  immediate: true,
})

function onConfirm(item: VipItem) {
  selectItem.value = item
  showPay()
}

function onScroll(e: Event) {
  emit('scroll', (e.target as unknown as HTMLDivElement).scrollTop)
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list
        :pull-down-refresh="execute"
        :loading="loading"
        :is-ready="!loading"
        @scroll="onScroll"
      >
        <div class="coin_card" style="pointer-events: auto;">
          <div>
            <div class="coin_num">{{ data?.user?.coins }}</div>
            <div class="coin_text">金币余额</div>
            <div class="btn_list">
              <dx-link to="/my/coin-records" class="card_btn">金币明细</dx-link>
              <dx-link to="/my/recharge-records?type=2" class="card_btn">充值记录</dx-link>
            </div>
          </div>
        </div>
        <div class="px-1.5 pb-3.5">
          <div class="recharge_title">在线充值</div>
          <div class="product_list">
            <div
              v-for="item in data?.list?.online"
              :key="item.id"
              class="product_item"
              @click="onConfirm(item)"
            >
              <div class="p_name">{{ item.coins }}金币</div>
              <img src="~/assets/images/recharge/recharge_coin@3x.png">
              <div class="p_price">
                <span>¥</span>{{ item.p }}
              </div>
              <div class="p_text"></div>
            </div>
          </div>
          <div className="recharge_title">温馨提示</div>
          <div class="tips_text" v-html="data?.desc?.replaceAll('##', '<br/>')" />
        </div>
      </dx-list>
    </div>
    <payment-action v-if="selectItem" v-model:show="payLayer" :data="selectItem" />
  </div>
</template>

<style lang="postcss" scoped>
.container {
  .coin_card {
    width: 9.413rem;
    height: 4rem;
    background: url('~/assets/images/recharge/recharge_bg@3x.png') no-repeat;
    background-size: 100% 100%;
    margin: 0.533rem auto;
    line-height: 1;
    padding: 0.533rem 0.666rem;

    .coin_num {
      color: var(--dx-base3-color);
      font-weight: bold;
      font-size: 0.906rem;
    }

    .coin_text {
      color: var(--dx-base8-color);
      font-size: 0.32rem;
      margin-top: 0.4rem;
    }

    .btn_list {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.506rem;

      .card_btn {
        width: 3.466rem;
        height: 0.96rem;
        border-radius: 0.05rem;
        line-height: 0.96rem;
        text-align: center;
        font-size: 0.346rem;
        background: rgba(255, 255, 255, 0.15);
        color: #ffffff;
      }
    }
  }

  .recharge_title {
    font-size: 0.4rem;
    font-weight: 500;
    color: var(--dx-base3-color);
  }

  .product_list {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 0.4rem;

    .product_item {
      width: 2.93rem;
      height: 3.8666rem;
      background: #242430;
      border-radius: 0.213rem;
      margin-right: 0.28rem;
      margin-bottom: 0.28rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-evenly;

      .p_name {
        color: #f3b610;
        font-size: 0.533rem;
      }

      .p_price {
        font-size: 0.8rem;
        color: var(--dx-base3-color);
        font-weight: bold;
        display: flex;
        flex-direction: row;
        align-items: flex-start;

        span {
          font-size: 0.4266rem;
        }
      }

      .p_text {
        color: var(--dx-base8-color);
        font-size: 0.32rem;
      }

      img {
        width: 1.066rem;
        height: 1.066rem;
      }

      &:nth-of-type(3n) {
        margin-right: 0;
      }
    }
  }

  .tips_text {
    margin-top: 0.4rem;
    color: var(--dx-base8-color);
    font-size: 0.4rem;
    line-height: 1.7;
  }
}
</style>
