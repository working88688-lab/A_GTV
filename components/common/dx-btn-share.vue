<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const props = withDefaults(
  defineProps<{
    tag?: 'copy' | 'share'
    shareTips?: string
    copyText?: string
  }>(),
  {
    tag: 'copy',
    shareTips: '请自行截图分享二维码',
    copyText: ''
  },
)

const __ = useNuxtApp()
const { copy } = useClipboard({ source: '', legacy: true })
const [name, bem] = createNamespace('share')
const classs = computed(() => {
  return [name, bem(props.tag)]
})
function onCopy() {
  copy(props.copyText || __.$Store.user.u.user.share_text)
  __.$Toast('复制成功，快去分享吧')
}

function onShare() {
  __.$Toast(props.shareTips)
}

function onClick() {
  if (props.tag === 'copy') {
    onCopy()
  }
  else {
    onShare()
  }
}
</script>

<template>
  <van-button
    :class="classs"
    v-bind="$attrs"
    round
    type="primary"
    @click="onClick"
  >
    <slot>{{ props.tag === 'copy' ? '复制链接分享' : '保存图片分享' }}</slot>
  </van-button>
</template>

<style scoped></style>
