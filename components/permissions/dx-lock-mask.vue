<template>
  <div
    class="dx-lock-mask relative h-full w-full"
    :class="{
      'no-permission': showMask
    }"
  >
    <slot></slot>

    <div class="dx-lock-mask-tips">
      <dx-button
        class="w-[250px] !text-sm"
        :class="{
          '!text-[#923600]': type === 2
        }"
        :color="type === 2 ? 'linear-gradient(to right, #ffc501, #ffb250)' : 'var(--dx-primary-color)'"
        v-bind="$attrs"
      >
        {{ tips }}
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
    &::before {
      content: '';
      display: block;
      position: absolute;
      left: -1px;
      right: -1px;
      top: -1px;
      bottom: -1px;
      backdrop-filter: blur(20px);
      background-color: rgba(16, 16, 17, 0.3);
    }

    .dx-lock-mask-tips {
      display: flex;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      white-space: nowrap;
    }
  }

  .dx-lock-mask-tips {
    display: none;
  }
}
</style>
