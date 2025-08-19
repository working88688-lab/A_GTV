<template>
  <div
    class="dx-lock-mask relative"
    :class="{
      'no-permission': showMask
    }"
  >
    <slot></slot>

    <div class="dx-lock-mask-tips pl-2 pr-1">
      <span class="text-white">{{ tips }}</span>
      <dx-button
        class="!my-1 !h-[26px] w-[75px] !text-sm"
        :class="{
          '!text-[#923600]': type === 2
        }"
        :color="type === 2 ? 'linear-gradient(to right, #ffc501, #ffb250)' : 'var(--dx-primary-color)'"
        v-bind="$attrs"
      >
        {{ type === 2 ? '立即支付' : '立即开通' }}
      </dx-button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

withDefaults(
  defineProps<{
    tips?: string
    type?: number
    showMask?: boolean
  }>(),
  {
    showMask: true
  }
)
</script>

<style lang="postcss" scoped>
.dx-lock-mask {
  &.no-permission {
    .dx-lock-mask-tips {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      white-space: nowrap;
      background-color: rgba(0, 0, 0, 0.6);
    }
  }
  .dx-lock-mask-tips {
    display: none;
  }
}
</style>
