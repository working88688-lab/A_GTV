<script setup lang="ts">
import type { ResourceType } from '~/types'

const props = withDefaults(
  defineProps<{
    title?: string
    message?: string
    showCancel?: boolean
    cancelText?: string
    confirmText?: string
    type?: ResourceType
    coins: number
    balance: number
  }>(),
  {
    title: '温馨提示',
    showCancel: true,
    cancelText: '取消',
    message: '你的余额不足，请充值',
    confirmText: '立即充值',
  },
)

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

function onClose() {
  emit('update:show', false)
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    :lock-scroll="false"
    teleport="body"
    class="no-bg"
    id="to-withdraw"
    close-on-popstate
    round
    v-bind="$attrs"
    closeable
    transition="van-dialog-bounce"
    :style="{ width: '280px' }"
    :close-icon="''"
    @click-overlay="onClose"
    @click-close-icon="onClose"
  >
    <div class="text-normal flex flex-col bg-[#181920] px-[28px] pb-[28px] pt-2.2 leading-3 text-white">
      <h2 class="mb-1.5 text-center text-xl font-medium">
        {{ props.title }}
      </h2>
     
      <div class="share-content whitespace-pre-line px-1 text-center text-normal">
        {{ props.message }}
      </div>
      <div class="text-center text-3xl text-[#ff852c] my-[6px]">
        {{ props.coins }}金币
      </div>
      <div class="text-center">
        <span class="text-[#999999] text-sm">剩余金币</span>
        <span class="ml-1.5 text-default text-primary">{{ props.balance }}</span>
      </div>
      <div class="mt-[18px] flex gap-2 text-base flex-center btn-box">
        <dx-button
          v-if="showCancel"
          color="rgba(255, 255, 255, 0.2)"
          size="small"
          round
          @click="onClose"
        >
          {{ props.cancelText }}
        </dx-button>
        <dx-button
          class="sure"
          color="linear-gradient(to bottom, #36f, #4e3af9)"
          size="small"
          round
          to="/my/recharge"
          @click="onClose"
        >
          {{ props.confirmText }}
        </dx-button>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss" scoped>
#to-withdraw.no-bg {
  width: 280px !important;

  .btn-box {
    :deep(.van-button) {
      width: 98px;
      border: none;
    }
  }
}
</style>
