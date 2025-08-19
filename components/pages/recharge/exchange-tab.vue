<script setup lang="ts">
import type { VipItem } from '~/types'

const emit = defineEmits<{
  scroll: [e: number]
}>()
const __ = useNuxtApp()
const selectIndex = ref(0)
const { u: user } = storeToRefs(useUserStore())
const { value: payLayer, open: showPay } = useBoolean()
// const { value: withdrawLayer, open: showWithdraw } = useBoolean()
const { data, loading, execute } = useMyFetch<{
  product: VipItem[]
  product_coins_text: string
  run_light: string
}>({
  api: 'api/order/productList',
  params: {
    type: 2,
    pay_type: 'online',
  },
  immediate: true,
})

const selectItem = computed(() => {
  return data.value.product?.[selectIndex.value] ?? {}
})

function onSelect(index: number) {
  selectIndex.value = index
}

function onConfirm() {
  showPay()
}

function onScroll(e: Event) {
  emit('scroll', (e.target as unknown as HTMLDivElement).scrollTop)
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list :pull-down-refresh="execute" :loading="loading" :is-ready="!loading" @scroll="onScroll">
        <div class="scroll-bg">
          <div v-if="data?.run_light" class="mb-1.5 pl-1">
            <dx-notice-bar background="rgba(150, 150, 150, 0.1)" :text="data.run_light" />
          </div>
          <div class="px-1">
            <div class="coins-header mb-1.5 flex h-[110px] items-center justify-between pl-2 pr-2.5">
              <div>
                <div class="mb-0.5 text-normal text-[#e6e6e6]">
                  账户余额
                </div>
                <div
                  class="text-2xl "
                >
                  {{ user.coins }}
                  汤币
                </div>
              </div>
            </div>

            <div class="mt-4">
              <div class="grid grid-cols-3 gap-[10px]">
                <div
                  v-for="(item, index) in data.product"
                  :key="index"
                  class="card flex-col-center pb-1.5 pt-2"
                  :class="{
                    'is-selected': index === selectIndex,
                  }"
                  @click="onSelect(index)"
                >
                  <span class="">{{ item.pname }}</span>
                  <span class="mb-[2px] text-2xl font-medium my-0.5">¥ {{ item.promo_price }}</span>
                  <span v-if="item.free_coins" class="text-sm">赠送{{ item.free_coins }}汤币</span>

                  <div v-if="item.free_coins" class="tag">
                    赠送
                  </div>
                </div>
              </div>

              <h6 class="mb-1 mt-2 text-2xl">
                支付提醒
              </h6>
              <div class="whitespace-pre-line text-sm text-base3" v-html="data.product_coins_text" />
            </div>
          </div>
        </div>
      </dx-list>
    </div>

    <div class="mt-1">
      <div class="mx-1 flex items-center justify-between rounded-full bg-mgray py-0.5 pl-2 pr-0.5">
        <div class="flex items-baseline">
          <span class="font-medium">合计：</span>
          <div class="text-[#f7bb0f]">
            <span class="text-4xl font-bold">{{ selectItem?.promo_price ?? 0 }}</span>
            <span class="ml-[2px] align-text-top text-sm font-semibold">元</span>
          </div>
        </div>

        <dx-button class="!h-[40px] !w-[115px] font-medium" round @click="onConfirm">
          立即充值
        </dx-button>
      </div>

      <div class="flex-center mb-1.5 mt-1 text-sm">
        支付中如有问题反馈，请联系
        <dx-link class="text-primary" to="/user/customer">
          在线客服
        </dx-link>
      </div>
    </div>
    <payment-action v-model:show="payLayer" :data="selectItem" />
  </div>
</template>

<style lang="postcss" scoped>
.scroll-bg {
  padding-top: var(--van-nav-bar-height);
  background-position: right top;
  background-size: 100% 180px;
  background-repeat: no-repeat;
  background-image: url(~/assets/images/recharge/recharge-coin-banner.jpg)
}
.card {
  background-color: var(--dx-base2-color);
  border-radius: 6px;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.2);
  height: 120px;
  .tag {
    position: absolute;
    left: -1px;
    top: -1px;
    background: linear-gradient(to right, #fc4a46, #fb783f);
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 8px 0 12px 0;
  }

  &.is-selected {
    border-color: var(--dx-primary-color);
    background: linear-gradient(135deg, #7c3c57, #27262b, #27262b, #592f31);
  }
}
</style>
