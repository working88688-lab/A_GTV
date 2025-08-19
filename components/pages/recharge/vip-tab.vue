<script setup lang="ts">
import type { VipItem } from '~/types'

const emit = defineEmits<{
  scroll: [e: number]
}>()

const __ = useNuxtApp()
const selectIndex = ref(0)
const { u: user } = storeToRefs(useUserStore())

const { value: payLayer, open: showPay } = useBoolean()
const { data, loading, execute } = useMyFetch<{
  product: VipItem[]
  product_vip_text: string
  run_light: string
}>({
  api: 'api/order/productList',
  params: {
    type: 1,
    pay_type: 'online',
  },
  immediate: true,
})

const selectItem = computed(() => {
  return data.value.product?.[selectIndex.value] ?? {}
})

function onTouchMove(event: Event) {
  event.stopPropagation()
}

function onConfirm() {
  showPay()
}

function onSelect(index: number) {
  selectIndex.value = index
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
        <div class="scroll-bg">
          <div v-if="data?.run_light" class="mb-2 pl-1">
            <dx-notice-bar :text="data.run_light" />
          </div>
          <div class="mt-2 px-2.5">
            <div class="flex items-center mb-2">
              <div class="relative flex-shrink-0">
                <dx-avatar :size="1.2" :item="user" border />
                <dx-vip-icon class="thum_border" :value="user.vip_level" />
              </div>
              <div class="ml-1">
                <div class="text-2xl font-bold">
                  {{ user.nickname }}
                </div>
                <dx-vip-level class="text-sm text-[#bbbdbd]" />
              </div>
            </div>
            <div :class="[user.expired_at ? '' : 'invisible']">
              有效期：{{ user.expired_at }}
            </div>
          </div>
          <div class="px-1 mt-5" @touchstart="onTouchMove">
            <dx-x-list v-if="data.product?.length" :scrollbar="false">
              <div
                v-for="(item, index) in data.product"
                :key="item.id"
                class="card w-7 inline-block text-center mx-0.5 bg-base2 relative"
                :class="{
                  'is-select': index === selectIndex,
                }"
                @click="onSelect(index)"
              >
                <div class="flex flex-col justify-end h-full">
                  <div class="text-sm">
                    {{ item.pname }}
                  </div>
                  <div class="my-0.5">
                    ¥{{ item.promo_price }}
                  </div>
                  <div class="line-through text-tiny text-base3">
                    原价¥{{ item.price }}
                  </div>

                  <div class="text-sm py-0.5 mt-1.5 bg-base2 left-0 bottom-0 w-full bottom-tip">
                    省¥{{ item.price - item.promo_price }}
                  </div>

                  <div v-if="index === selectIndex && item.corner_tip" class="corner_tip">
                    {{ item.corner_tip }}
                  </div>
                </div>
              </div>
            </dx-x-list>
          </div>
          <div class="px-1">
            <div class="mt-1 whitespace-pre-line text-center text-base13" v-html="selectItem?.description" />
            <h6 class="flex-center my-2 text-[#fbd8cc]">
              <img class="mr-0.5 !h-[12px] !w-2" src="@assets/images/recharge/left.png" alt="">
              会员权限 共计
              <span class="text-primary">{{ selectItem.right?.length }}项</span>
              权益
              <img class="ml-0.5 !h-[12px] !w-2" src="@assets/images/recharge/right.png" alt="">
            </h6>

            <div class="grid grid-cols-3 gap-1">
              <div
                v-for="(item,) in selectItem.right"
                :key="item.id"
                class="flex-col-center h-8 rounded-sm text-center"
              >
                <div class="h-3 w-3">
                  <dx-image no-bg :src="item.img" />
                </div>
                <div class="my-[2px]">
                  {{ item.name }}
                </div>
                <div class="text-[11px] text-[#bbbdbd]">
                  {{ item.desc }}
                </div>
              </div>
            </div>
            <h6 class="mb-1 mt-2 text-2xl">
              支付提醒
            </h6>
            <div class="whitespace-pre-line text-sm text-base3" v-html="data.product_vip_text" />
          </div>
        </div>
      </dx-list>
    </div>

    <div class="mt-1">
      <div class="grid grid-cols-2 !h-[52px]">
        <div class="text-center bg-base2 flex flex-col justify-center">
          <div class="text-xl">
            合计：{{ selectItem?.promo_price ?? 0 }}元
          </div>
          <div class="flex-center  text-tiny">
            支付问题反馈，点击联系
            <dx-link class="text-myellow" to="/user/customer">
              在线客服
            </dx-link>
          </div>
        </div>
        <dx-button
          block
          :round="false"
          class="font-medium !h-full !rounded-none"
          @click="onConfirm"
        >
          立即充值
        </dx-button>
      </div>
    </div>
    <payment-action v-model:show="payLayer" :type="0" :data="selectItem" />
  </div>
</template>

<style lang="postcss" scoped>
.scroll-bg {
  padding-top: var(--van-nav-bar-height);
  background-position: right top;
  background-size: 100% 180px;
  background-repeat: no-repeat;
  background-image: url(~/assets/images/recharge/recharge-vip-banner.jpg)
}
.thum_border {
  position: absolute;
  width: 54px;
  height: 54px;
  left: 0px;
  top: -4px;
}

.card {
  width: 100px;
  height: 120px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  &.is-select {
    background: linear-gradient(135deg, #7c3c57, #27262b, #27262b, #592f31);
    border-color: var(--dx-primary-color);
    .bottom-tip {
      background-color: var(--dx-primary-color);
    }
  }

  .corner_tip {
    background-color: var(--dx-primary-color);
    border-radius: 4px 0 6px 0;
    position: absolute;
    left: 0;
    top: 0;
    font-size: 10px;
  }
}
</style>
