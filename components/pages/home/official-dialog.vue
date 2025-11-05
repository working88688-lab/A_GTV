<!--
    desc: 首页官方消息
    date: 2024.03.27
-->
<script setup lang="ts">
const props = defineProps<{
  content?: string
}>()

const emit = defineEmits<{
  close: []
  confirm: []
}>()

function onClose() {
  emit('close')
}

function onConfirm() {
  emit('confirm')
}

const official_content = computed(() => {
  return props.content
    ?.replaceAll(/([\w.%+-]+@[a-z0-9.-]+\.[a-z]{2,})/gi, ($1) => {
      return `<a href="mailto:${$1}" class="dialog-item-link" target="__blank">${$1}</a>`
    })
    ?.replaceAll('【', '<div class="dialog-item-title" >【')
    .replaceAll('】', '】</div>')
    .replaceAll(/(https?:\/\/\S+)/gi, ($1) => {
      return `<a href="${$1}" class="dialog-item-link" target="__blank">${$1}</a>`
    })
    .replaceAll(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g, ($1) => {
      return `<strong class="dialog-item-strong" ">${$1}</strong>`
    })

    .replaceAll('\n', '<br />')
})
</script>

<template>
  <van-dialog
    v-bind="$attrs"
    class="offical-dialog text-base4"
    :close-on-popstate="true"
    :lock-scroll="false"
    teleport="body"
    close-on-click-overlay
    :style="{ background: 'transparent' }"
  >
    <template #title>
      <div class="official-header">
        <img style="width: 100%; height: auto" src="~/assets/images/notice_head.png" alt="">
        <h3 class="official-title">
          官方消息
        </h3>
      </div>
    </template>
    <div class="dx-list bg-white">
      <dx-list>
        <!-- eslint-disable-next-line -->
        <div class="text-default whitespace-pre-line" v-html="official_content"></div>
      </dx-list>
    </div>

    <template #footer>
      <div class="grid grid-cols-2 bg-white">
        <dx-button
          class="!h-[42px] app-store"
          color="rgba(32, 112, 255, 0.1)"
          :round="false"
          @click="onClose"
        >
          应用中心
        </dx-button>

        <dx-button
          class="!h-[42px]"
          color="var(--dx-primary-color)"
          :round="false"
          @click="onConfirm"
        >
          我知道了
        </dx-button>
      </div>
    </template>
  </van-dialog>
</template>

<style lang="less">
.offical-dialog {
  width: 304px;
  .van-dialog__header {
    padding-top: 0;
  }
}
</style>

<style lang="less" scoped>
.dx-list {
  height: 5rem;
  color: #000;
  padding: 0 0.533rem;
  margin-top: -5px;
  padding-top: 5px;
}
:deep(.dialog-item-title) {
  color: var(--van-button-warning-background);
  margin: 4px 0;
  & + br {
    display: none;
  }
}
:deep(.scroller) {
  padding: 0 !important;
}
:deep(.dialog-item-link) {
  color: var(--van-primary-color);
}
.scroller {
  padding: 12px;
  z-index: 99;
}

.official-header {
  position: relative;

  .official-title {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    text-align: center;
    color: #000;
    font-size: 0.666rem;
    font-weight: bold;
    padding-bottom: 8px;
  }
}

.official-dialog {
  :deep(.van-button) {
    border-radius: 0;
  }
}

.app-store {
  :deep(.van-button__text) {
    color: var(--dx-primary-color);
  }
}
</style>
