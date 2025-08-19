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
    cancelText: '分享得VIP',
    message: '开通VIP可畅享无限观看\n邀请好友注册立刻送3天VIP',
    confirmText: '开通VIP',
  },
)

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const globalStore = useGlobalStore()

const resource_vip_tip = computed(() => {
  if (props.type) {
    const key = `${props.type}_pop_vip_tips` as const

    return globalStore.config.pop_conf?.[key] ?? props.message
  }
  return props.message
})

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
    close-on-popstate
    round
    v-bind="$attrs"
    closeable
    transition="van-dialog-bounce"
    :style="{ width: '80%' }"
    @click-overlay="onClose"
    @click-close-icon="onClose"
  >
    <div class="text-normal flex flex-col bg-base7 px-2 py-2 leading-3 text-white">
      <h2 class="mb-1 text-center text-xl font-medium">
        {{ props.title }}
      </h2>
      <div
        v-if="resource_vip_tip"
        class="share-content whitespace-pre-line px-1 text-center text-default"
        v-html="resource_vip_tip"
      />
      <div v-else class="share-content whitespace-pre-line px-1 text-center text-default">
        {{ props.message }}
      </div>
      <div class="mb-2 mt-4 flex gap-2 text-default">
        <dx-button
          v-if="showCancel"
          class="flex-1"
          color="var(--dx-popup-first-button-color)"
          block
          to="/share/index"
          @click="onClose"
        >
          {{ props.cancelText }}
        </dx-button>
        <dx-button
          class="flex-1"
          block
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
.share-content {
  color: var(--dx-dialog-content-text-color);
}
</style>
