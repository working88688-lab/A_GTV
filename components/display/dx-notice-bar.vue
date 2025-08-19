<template>
  <div v-if="text" class="dx-notice-bar relative">
    <van-notice-bar scrollable :text="text" color="#fff">
      <template #left-icon>
        <div class="gradient h-[14px] w-[14px]">
          <img src="~/assets/image-icons/notice.png" alt="">
        </div>
      </template>
    </van-notice-bar>
    <div class="linear-bg"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  text?: string
  background?: string
}>()
</script>

<style lang="postcss" scoped>
.linear-bg {
  position: absolute;
  left: 14px;
  top: 0;
  bottom: 0;
  width: 30px;
  background: linear-gradient(to right, rgba(10, 10, 10) 10%, rgba(0, 0, 0, 0) 100%);
}

:deep(.van-notice-bar__wrap) {
  background-color: v-bind(background);
}
</style>
