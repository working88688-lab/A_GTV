<template>
  <van-popup
    close-on-click-overlay
    position="bottom"
    :style="{ height: '68%', width: '100%' }"
    :lock-scroll="false"
    :overlay="false"
    teleport="body"
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="container">
      <div class="video-detail-buyLayer1-title">
        <p>选集<span class="text-sm text-base8 ml-1">共{{ list?.length }}集</span></p>
        <span class="tag-list-title ml-4 truncate text-white"></span>
        <span class="btn-close" @click="onClose">关闭</span>
      </div>
      <div class="scroll-container">
        <dx-list>
          <div class="dx-list flex">
            <collect-item v-for="item in list" :item="item" :id="id" :key="item.id"/>
          </div>
        </dx-list>
      </div>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import type { CollectionItem } from '~/types'
const props = defineProps<{
  title?: string
  list?: CollectionItem[]
  id: string
}>()

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const __ = useNuxtApp()

const onClose = () => {
  emit('update:show', false)
}

useDeactivated(onClose)
</script>

<style lang="less" scoped>
.video-detail-buyLayer1-title {
  font-size: 0.45rem;
  font-weight: 500;
  // color: #333;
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

.dx-list {
  flex-wrap: wrap;
  gap: 12px 0;
}
</style>
