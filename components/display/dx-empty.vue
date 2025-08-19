<script setup lang="ts">
import type { EmptyProps } from 'vant'

withDefaults(
  defineProps<{
    position?: string
    size?: EmptyProps['imageSize']
    description?: string
  }>(),
  {
    position: 'static',
    size: () => ['8.6rem', '5rem'],
    description: '什么都没有，好空虚啊',
  },
)

const [name, bem] = createNamespace('empty')

const classNames = computed(() => {
  return [bem()]
})
</script>

<template>
  <div class="flex-center" :class="classNames">
    <van-empty :image-size="size" :description="description" v-bind="$attrs">
      <template #image>
        <slot name="empty">
          <img class="empty-icon" src="~/assets/images/noData.png" alt="">
        </slot>
      </template>
    </van-empty>
  </div>
</template>

<style lang="less">
.dx-empty {
  .empty-icon {
    object-fit: cover;
    width: 100%;
    height: auto;
  }
  .van-empty__image {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
