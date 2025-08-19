<template>
  <div class="video-header absolute flex items-center justify-between">
    <van-icon name="arrow-left" color="#fff" class="back-icon" @click="__.$Back"></van-icon>
    <div class="fullscreen">
      <van-icon name="expand-o" color="#fff" />
    </div>
    <report-popup :id="id" custom @submit="onReport">
      <template #default="{ open }">
        <div class="report text-base" @click="open">
          <van-icon name="warning-o" color="#fff" />
          举报
        </div>
      </template>
    </report-popup>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  id?: number
}>()

const __ = useNuxtApp()
const onReport = (content: string) => {
  __.$Api.Video.report({
    mv_id: props.id,
    content
  })
}
</script>
<style lang="postcss" scoped>
.video-header {
  top: 0;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 1011;
  box-sizing: content-box;
  padding: 0.5rem 0.4rem;
  .back-icon {
    user-select: none;
  }
  .fullscreen {
    position: absolute;
    right: 2rem;
    display: none;
    img {
      width: 0.5rem;
    }
  }
}
</style>
