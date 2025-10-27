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
  }>(),
  {
    title: '温馨提示',
    cancelText: '取消',
    message: '成为VIP即可发表评论哦～',
    confirmText: '成为VIP',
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
    id="vip-popup"
    close-on-click-overlay
    :lock-scroll="false"
    teleport="body"
    class="no-bg"
    close-on-popstate
    round
    v-bind="$attrs"
    closeable
    transition="van-dialog-bounce"
    :style="{ width: '280px' }"
    close-icon=""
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
      <div class="mt-[18px] flex gap-2 text-base flex-center btn-box">
        <dx-button
          class="sure"
          color="linear-gradient(109deg, #ffe391 0%, #ff9500 100%)"
          size="small"
          round
          to="/my/vip"
          @click="onClose"
        >
          {{ props.confirmText }}
        </dx-button>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss" scoped>
#vip-popup.no-bg {
  width: 280px !important;

  .btn-box {
    :deep(.van-button) {
      width: 98px;
      border: none;
    }
    .sure {
      :deep(.van-button__text) {
        color: #333333;
      }
    }
  }
}
</style>
