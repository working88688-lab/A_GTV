<template>
  <van-popup
    close-on-click-overlay
    :style="{ padding: '0.5rem' }"
    :lock-scroll="false"
    round
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="text-center">
      <h6 class="text-2xl">温馨提示</h6>
      <div class="px-4 pb-4 pt-2">
        <p class="mb-1">还有更多精彩内容哦！</p>
        <p class="">
          支付
          <span class="text-primary">{{ videoInfo?.coins }}金币</span>
          购买即可观看完整版
        </p>
      </div>
      <div class="btn-group">
        <dx-button class="" block @click="onSubmit">立即购买</dx-button>
      </div>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import type { OriginalItem, VideoItem } from '~/types'
const props = defineProps<{
  videoInfo?: VideoItem | OriginalItem
}>()

const emit = defineEmits<{
  'update:show': [e: boolean]
  submit: []
}>()

const __ = useNuxtApp()

const onClose = () => {
  emit('update:show', false)
}

const onSubmit = () => {
  onClose()
  emit('submit')
}

useDeactivated(onClose)
</script>

<style lang="postcss"></style>
