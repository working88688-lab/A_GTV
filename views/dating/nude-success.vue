<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const globalStore = useGlobalStore()
const { cache } = storeToRefs(useDynamicStore())
const { config } = storeToRefs(globalStore)

const { copy } = useClipboard({ legacy: true })

function onCopy(_val: string) {
  copy(_val)
  __.$Toast('复制成功')
}
</script>

<template>
  <div class="container">
    <div class="text-center px-3 mt-2">
      <img src="~/assets/image-icons/success.png" alt="icon" class="mx-auto !w-12">
      <div class="text-2xl font-medium my-0.5">
        支付成功
      </div>
      <div class="text-base3">
        完成之后可在【我的】- 【我的订单】中查看并发布体验评价
      </div>

      <div class="mt-2">
        <div class="mb-0.5">
          妹子联系方式：
        </div>
        <div v-for="(item, index) in cache.NUDE_RESULT.chat_contact" :key="index" class="text-morange" @click="onCopy(item.val)">
          <span>{{ item.name }}：</span> {{ item.val }} <span class="ml-0.5">(点击复制)</span>
        </div>
      </div>
    </div>

    <div class="px-1 mt-3">
      <div class="grid grid-cols-1 gap-1 mb-2">
        <div v-for="item in config.chat_contact" :key="item.name" class="flex items-center bg-base2 py-1.5 rounded-sm px-1">
          <div class="size-4 rounded-full overflow-hidden">
            <dx-image :src="item.icon" />
          </div>
          <div class="ml-1">
            <div class="text-xl">
              {{ item.name }}
            </div>
            <div class="text-sm text-base3">
              {{ item.des }}
            </div>
          </div>
          <div class="ml-auto">
            <dx-link class="flex-center bg-primary text-sm px-1 py-0.5 rounded" target="_blank" :to="item.url" external>
              立即联系
            </dx-link>
          </div>
        </div>
      </div>

      <div v-if="cache.NUDE_RESULT.wxts" class="mb-1 text-xl font-medium">
        温馨提示
      </div>
      <div class="whitespace-pre-line" v-html="cache.NUDE_RESULT.wxts" />
    </div>

    <dx-link to="/user/customer" replace class="absolute right-1 bottom-1 text-5xl">
      <van-icon name="service" />
    </dx-link>
  </div>
</template>

<style lang="postcss" scoped>
.icon {
  color: var(--van-success-color);
}
</style>
