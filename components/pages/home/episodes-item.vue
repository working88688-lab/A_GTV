<script setup lang="ts">
import type { DanMeiItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: DanMeiItem
    showBtn?: boolean
    isLink?: boolean
    showComment?: boolean
  }>(),
  {
    item: () => ({}) as unknown as DanMeiItem,
    isLink: true,
    showBtn: false,
    showComment: true,
  },
)
console.log(props.item, 99);

</script>

<template>
  <dx-stack-link :id="item.mv_id_ary[0]" class="hot-item">
    <dx-cover class="card_item_thumb mr-1" :poster="item.image_url">
      <div class="hot-info text-sm flex justify-between items-center text-base3">
        <span>
          <slot name="playCount"></slot>
        </span>
        <span>{{ item.tip }}</span>
      </div>
    </dx-cover>
    <div class="hot-title text-base3">{{ item.title }}</div>
  </dx-stack-link>
</template>

<style lang="less" scoped>
.hot-item {
  width: 91px;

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
    padding: 0.23rem 0;
    font-size: 0.347rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>