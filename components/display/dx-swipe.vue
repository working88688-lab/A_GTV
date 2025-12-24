<script setup lang="ts">
import type { AdItem } from '~/types'

const props = withDefaults(
  defineProps<{
    list?: (AdItem | any)[]
    height?: number
    isLink?: boolean
    autoplay?: number
    numIndicator?: boolean
  }>(),
  {
    list: () => [],
    height: 140,
    isLink: true,
    autoplay: 0,
    numIndicator: true,
  },
)
</script>

<template>
  <van-swipe
    v-if="list?.length"
    style="--van-swipe-indicator-inactive-background: #fff; --van-swipe-indicator-inactive-opacity: 1"
    :autoplay="autoplay"
    :height="height"
    class="my-swipe flex-shrink-0 rounded-sm"
  >
    <van-swipe-item class="dx-swiper-item-report" v-for="item in props.list" :key="item.id">
      <dx-ad-link v-if="isLink" class="my-swipe-item" :data="item">
        <slot name="item" :item="item">
          <div class="h-full aspect-w-7">
            <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
          </div>
        </slot>
      </dx-ad-link>
      <dx-image
        v-else
        fit="fill"
        :src="item.img_url"
        :alt="item.title"
      />
    </van-swipe-item>

    <template v-if="numIndicator" #indicator="{ active, total }">
      <div v-if="total > 1" class="swipe-custom-indicator">
        {{ active + 1 }}/{{ total }}
      </div>
    </template>
  </van-swipe>
</template>

<style lang="less">

.my-swipe {
  .dx-swiper-item-report {
    .report-click-item{
      width: 100%;
      height: 100%;
    }
  }
  .my-swipe-item {
    height: 100%;
  }

  .dx-image {
    &--element {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}
.van-swipe__indicators {
  will-change: transform;
}

.swipe-custom-indicator {
    will-change: transform;
    position: absolute;
    right: 0px;
    bottom: 5px;
    padding: 2px 10px;
    font-size: 12px;
    color: #fff;
    min-width: 34px;
    background-color: var(--dx-opacity-bg);
    border-radius: 50px 0 0 50px;
  }
</style>
