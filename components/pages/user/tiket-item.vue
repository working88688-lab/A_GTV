<script setup lang="ts">
import type { Tiket } from '~/types'

const props = defineProps<{
  item: Tiket
  timeout?: boolean
}>()

const [, bem] = createNamespace('ticket')

const classNames = computed(() => {
  return [bem({ timeout: props.timeout })]
})
</script>

<template>
  <div :class="classNames" class="my-1.5 flex items-center justify-end last:mb-0">
    <div class="mr-4 w-16">
      <div class="text-[#282828]">
        汤币视频免费观影券
      </div>
      <div class="text-sm text-gray-400">
        {{ item?.expired_str ? `到期${item?.expired_str}` : '' }}
      </div>
    </div>
    <div class="flex-center mr-2 h-10 text-center">
      <div class="btn-use flex-col-center h-5 w-5 rounded-full text-mini">
        <div>立即</div>
        <div>使用</div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.dx-ticket {
  background: center / cover no-repeat url('~/assets/images/user/ticketBg.png');
  width: 9.1rem;
  height: 1.978rem;
  &--timeout.dx-ticket {
    background: center / cover no-repeat url('~/assets/images/user/ticketBgGrey.png');
    .btn-use {
      /* color: #fff; */
      background: #b4b4b4;
    }
  }
  .btn-use {
    color: #ff4e4d;
    background: #ffdb9d;
  }
}
</style>
