<script setup lang="ts">
import type { DanMeiItem, VideoItem } from '~/types'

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

console.log(props.item, 77);

</script>

<template>
  <dx-stack-link
    :id="item.uid"
    :item="item as unknown as VideoItem"
    :is-link="isLink"
    :class="`rank-item flex w-full items-center mb-0.5 px-1`"
  >
    <dx-cover class="card-item-thumb mr-1" :poster="item.image_url">
      <p class="card-rating flex items-center justify-end text-base3 text-sm pr-1.5">
        {{ item.tip }}
      </p>
    </dx-cover>

    <div class="card-info flex flex-col justify-between h-full text-base3 text-sm">
      <h3 class="line-clamp-2">{{ item.title }}</h3>
      <!-- type -->
      <div>
        <p class="type-item">{{ item.type }}</p>
      </div>
      <div class="flex items-center gap-0.75">
        <dx-avatar-info :item="item.user" avatar-key="avatar_url" :avatar-props="{size: 0.88}"/>
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="less" scoped>

.rank-item {
  height: 3.65rem;

  .card-item-thumb {
    position: relative;
    width: 2.96rem;
    height: 100%;
    
    .card-rating {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 50px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));
    }
  }
  .card-info {
    flex: 1;
    max-width: calc(100% - 2.96rem);

    .type-item {
      margin: 0.32rem;
      height: 0.533rem;
      padding: 0 0.14rem;
      line-height: 0.533rem;
      text-align: center;
      font-size: 0.2933rem;
      color: var(--dx-base8-color);
      width: -moz-max-content;
      width: max-content;
      background: var(--dx-base10-color);
      border-radius: 0.0533rem;
    }
  }
}

</style>