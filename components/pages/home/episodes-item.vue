<script setup lang="ts">
import type { DanMeiItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: DanMeiItem
    showInfo?: boolean
    type?: string
    showIcon?: boolean
  }>(),
  {
    item: () => ({}) as unknown as DanMeiItem,
    showInfo: true,
    showIcon: false,
  },
)

const itemId = computed(() => {
  if (props.type === 'watched') {
    return props.item.id
  }
  else {
    return props.item.mv_id_ary[0]
  }
})
const imgSrc = computed(() => {
  if (props.type === 'watched') {
    return props.item.cover_thumb_url
  }
  else {
    return props.item.image_url
  }
})
</script>

<template>
  <dx-stack-link :id="itemId" class="hot-item">
    <dx-cover class="card_item_thumb mr-1" :poster="imgSrc">
      <div v-if="showInfo" class="hot-info text-sm flex justify-between items-center text-base3">
        <span>
          <slot name="playCount" />
        </span>
        <span>{{ item.tip }}</span>
      </div>
      <dx-pay-type
        v-if="showIcon"
        :coins="item.coins"
        class="absolute"
      />
    </dx-cover>
    <div class="hot-title text-base3">
      {{ item.title }}
    </div>
  </dx-stack-link>
</template>

<style lang="less" scoped>
.hot-item {
  width: 110px;

  .card_item_thumb {
    position: relative;
    width: 100%;
    border-radius: 6px;

    .hot-info {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 30px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
      padding: 0 10.5px;
      text-align: right;
    }
  }

  .hot-title {
    margin-top: 8px;
    font-size: 12px;
    color: #eee;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
