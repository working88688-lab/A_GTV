<template>
  <van-popup
    close-on-click-overlay
    position="bottom"
    :style="{ height: '50%', width: '100%' }"
    :lock-scroll="false"
    :overlay="false"
    teleport="body"
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="container">
      <div class="video-detail-buyLayer1-title">
        <span></span>
        <span class="tag-list-title ml-4 truncate text-base3">{{ title }}</span>
        <span class="btn-close" @click="onClose">关闭</span>
      </div>
      <div class="scroll-container px-1.5">
        <dx-list>
          <van-radio-group v-model="checked" :icon-size="15">
            <van-radio v-for="(item, index) in list" :name="index">{{ item }}</van-radio>
        </van-radio-group>
        </dx-list>
      </div>
      <div class="btn-group">
        <dx-button class="" round block @click="onSubmit">确认提交</dx-button>
      </div>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import type { VideoItem } from '~/types'
const props = defineProps<{
  title?: string
  list: string[]
}>()

const checked = ref<number>(0)

const emit = defineEmits<{
  'update:show': [e: boolean]
  submit: [e: string]
}>()

const __ = useNuxtApp()

const onClose = () => {
  emit('update:show', false)
}
const onSubmit = () => {
  onClose()
  emit('submit', props.list[checked.value])
}
useDeactivated(onClose)

</script>

<style lang="less" scoped>
.video-detail-buyLayer1-title {
  font-size: 0.45rem;
  text-align: center;
  margin: 0.4rem 0;
  display: flex;
  padding: 0 12px;
  justify-content: space-between;
  .btn-close {
    font-size: 12px;
    color: #ccc;
    padding: 4px;
  }
}
.tag-list-title {
  max-width: 260px;
}

.scroll-container {
  :deep(.van-radio) {
    padding: 15px 0;
  }
}

.btn-group {
  padding: 24px 12px;
}
</style>
