<script setup lang="ts">
import type { CollectionItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: CollectionItem
    id: string
    index?: number
    isLink?: boolean
  }>(),
  {
    item: undefined,
    index: 0,
    isLink: false,
  },
)
</script>

<template>
  <dx-stack-link :id="item?.id" replace class="collection-item-default">
    <div :class="`collect-item ${item.id === Number(id) ? 'active' : ''}`">
      <p>{{ item.std_name }}</p>
      <img v-if="item.coins" class="absolute w-3 top-0 right-0" src="~/assets/images/video/detail_coin.png" alt="">
    </div>
  </dx-stack-link>
</template>

<style lang="postcss" scoped>
.collect-item {
  width: 1.2rem;
  height: 1.2rem;
  background: var(--dx-base10-color);
  color: var(--dx-base3-color);
  border-radius: 0.067rem;
  font-size: 0.32rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-right: 0.32rem;
  position: relative;
  &.active {
    background: var(--dx-primary-color);
    color: var(--van-text-color);
  }

  img {
    position: absolute;
  }
}
</style>
