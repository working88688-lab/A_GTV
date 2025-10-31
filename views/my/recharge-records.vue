<script setup lang="ts">
import type { RechargeItem } from '~/types'
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const route = useRoute()
const affect = ref(false)
const { listData, loading, refresh, isEmpty, isEnd, execute } = useFetchList<RechargeItem>({
  api: 'api/p/orderList',
  immediate: true,
  params: {
    type: route.query.type || 1
  }
})

const { copy } = useClipboard({ source: '', legacy: true })

function onCopy(value: string) {
  copy(value)
  __.$Toast(`复制编号${value}成功`)
}

function getData() {
  return refresh({
    type: route.query.type || 1
  })
}
</script>

<template>
  <div class="container">
    <van-nav-bar
      title="充值明细"
      :border="false"
      left-arrow
      @click-left="__.$Back"
    >
    </van-nav-bar>
    <dx-list-view
      ref="list"
      :list-props="{
        loading: loading,
        isEnd: isEnd,
        pullDownRefresh: refresh,
        pullup: execute,
        showEnd: false,
        isEmpty: isEmpty,
      }"
      :hasTabs="false"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :loading="affect"
    >
       <template #list>
          <div class="p-2">
            <div v-for="item in listData" :key="item.order_id" class="mb-2 rounded-sm bg-[#404040] p-2 last:mb-0">
              <div class="flex items-center justify-between text-2xl">
                <div class="left">
                  在线支付:{{ item?.pw_text }}
                </div>
                <div class="text-mred">
                  {{ item.status }}
                </div>
              </div>
              <div class="my-1 flex items-center justify-between text-base">
                <div class="flex items-center text-mini text-gray-400">
                  订单编号：{{ item.id }}
                </div>
                <div>{{ `¥${item?.amount}`  }}</div>
              </div>
              <div class="flex items-center justify-between text-2xl">
                <div class="text-sm flex-1 pr-0.5">
                  {{ item?.updated_at }} {{ item?.description }}
                </div>
                <dx-button color="#548ee5" plain class="!h-4" @click="onCopy(String(item.id))">
                  复制编号
                </dx-button>
              </div>
            </div>
          </div>
       </template>
    </dx-list-view>
  </div>
</template>
