<script setup lang="ts">
import type { Dating } from '~/types'

const props = defineProps<{
  item: Dating
}>()
</script>

<template>
  <dx-link :to="`/dating/detail?id=${item.id}`" class="yuepao_item">
    <div class="left_pic">
      <dx-image :src="item.cover" />
      <div class="buy_count">
        {{ item.buy_count }}人约过
      </div>
    </div>
    <div class="right_info flex-1 overflow-hidden text-base3">
      <div class="title truncate text-white">
        {{ item.title }}
      </div>
      <div class="tags my-1 line-clamp-1">
        {{ item.girl_tags }}
      </div>
      <div class="info">
        {{ item.girl_age }}岁/{{ item.girl_height }}cm/{{ item.girl_cup }}罩杯
      </div>
      <div class="bottom text-base3">
        <div class="address mr-2">
          <van-icon name="location-o" size="0.45rem" class="mr-0.5" />
          <span>{{ item.cityName }}</span>
        </div>
        <div class="view_count ml-auto">
          <van-icon name="eye-o" size="0.5rem" class="mr-0.5" />
          <span>{{ $Utils.formatNumber(item.view) }}</span>
        </div>
      </div>
    </div>
    <div class="right_top_icon">
      <img v-if="item.category_subscript === '轻度SM'" src="~/assets/images/search/light_sm.png" alt="">
      <img v-if="item.category_subscript === '中度SM'" src="~/assets/images/search/mid_sm.png" alt="">
      <img v-if="item.category_subscript === '重度SM'" src="~/assets/images/search/hard_sm.png" alt="">
    </div>
  </dx-link>
</template>

<style lang="postcss" scoped>
.yuepao_item {
  padding: 6px;
  display: flex;
  height: 130px;
  border-radius: 4px;
  box-shadow:
    5px 5px 7.5px rgba(0, 0, 0, 0.06),
    -5px -5px 7.5px rgba(0, 0, 0, 0.06);
  position: relative;
  background-color: var(--dx-base2-color);
  .left_pic {
    width: 96px;
    height: 120px;
    flex-shrink: 0;
    flex-grow: 0;
    border-radius: 4px;
    overflow: hidden;
    margin-right: 8px;
    position: relative;
  }
  .right_info {
    padding: 5px;
    width: 100%;
    height: 120px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .title {
      font-size: 15px;
    }
    .tags,
    .info,
    .address > span,
    .view_count > span {
      font-size: 13px;
    }

    .bottom {
      margin-top: 8px;
      display: flex;
      .icon {
        width: 12px;
        height: 12px;
        object-fit: contain;
      }
      .address,
      .view_count {
        display: inline-flex;
        align-items: center;
      }
    }
  }
  .right_top_icon {
    position: absolute;
    right: 8px;
    top: 0;
    flex-shrink: 0;
    img {
      width: 56px;
      height: 18px;
      object-fit: contain;
    }
  }
}
.buy_count {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  color: white;
  padding: 2px 6px;
  font-size: 10px;
  background-color: rgb(0, 0, 0, 0.2);
  text-align: center;
}
</style>
