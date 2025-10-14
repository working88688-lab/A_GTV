<script setup lang="ts">
import type { SwipeInstance } from 'vant'
import type { VipItem } from '~/types'

const swipeRef = ref<SwipeInstance>()
const activeIndex = ref(0)
const scrollTop = ref(0)
const { value: payLayer, open: showPay } = useBoolean()
function onScroll(e: number) {
  scrollTop.value = e
}

const isFixed = computed(() => {
  return scrollTop.value > 40
})

const { data, loading, execute } = useGtvFetch<{
  list: { online: VipItem[] }
  privilege: any[]
  product_vip_text: string
  run_light: string
}>({
  api: 'api/product/list',
  params: {
    type: 1,
  },
  immediate: true,
  success() { },
})

const selectItem = computed(() => data.value.list?.online[activeIndex.value])

function swipeChange(index: number) {
  activeIndex.value = index
}
</script>

<template>
  <div class="container" :class="{ 'is-fixed': isFixed }">
    <van-nav-bar
      title="会员中心"
      left-arrow
      :border="false"
      @click-left="$router.back"
    >
      <template #right>
        <dx-link to="/my/recharge-records?type=1" class="text-center text-tiny">
          充值明细
        </dx-link>
      </template>
    </van-nav-bar>

    <div v-if="data?.list?.online" class="swipe-container">
      <van-swipe
        ref="swipeRef"
        v-model:active="activeIndex"
        :loop="false"
        :width="280"
        :height="155"
        @change="swipeChange"
      >
        <van-swipe-item
          v-for="(item, index) in data.list.online"
          :key="item.id"
          :class="`card-item${activeIndex === index ? ' active' : ''}`"
        >
          <!-- <img class="bargain" src="~/assets/images/user/bargain.png" alt="">
          <h3 class="title">
            {{ item.pname }}
          </h3>
          <span class="tips">
            {{ item.valid_date }}
          </span>
          <div class="price flex items-end">
            <span class="new">¥ {{ item.p }}</span>
            <span class="old">¥ {{ item.op }}</span>
          </div> -->
          <dx-image :src="item.img" fit="inherit" class="w-full" />
        </van-swipe-item>
      </van-swipe>
    </div>

    <dx-list
      :loading="loading"
      :is-ready="!loading"
      @scroll="onScroll"
    >
      <!-- 会员权益 -->
      <div v-if="selectItem?.right?.length" class="benefits">
        <img class="title" src="~/assets/images/user/vip-benefits.png" alt="">
        <div v-for="item in selectItem?.right" :key="item.id" class="benefit-item flex-center gap-2.1">
          <div class="icon">
            <dx-image :src="item.img_url" class="w-full" />
          </div>
          <div class="info flex-1">
            <h3>{{ item.name }}</h3>
            <p class="text-sm text-base6">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </dx-list>

    <div class="btn-group flex items-center justify-between">
      <div class="price text-normal">
        需支付：<span class="text-2xl">{{ selectItem?.p || 0 }}</span>
      </div>
      <dx-button round @click="showPay">
        确定购买
      </dx-button>
    </div>

    <!-- 会员中心 -->
    <!-- <vip-tab @scroll="onScroll" /> -->
    <!-- 金币钱包 -->
    <!-- <exchange-tab @scroll="onScroll2" /> -->
  </div>
  <payment-action v-model:show="payLayer" :type="0" :data="selectItem" />
</template>

<style lang="postcss" scoped>
.container {
  overflow-x: hidden;

  &.is-fixed {
    :deep(.van-tabs__wrap) {
      background-color: var(--dx-container-color);
    }
  }
}

.swipe-container {
  padding: 0 47.5px;
  margin-bottom: 20.5px;

  .van-swipe {
    overflow: inherit;
    padding-bottom: 15px;

    --van-swipe-indicator-size: 3px;

    :deep(.van-swipe__indicators) {
      bottom: 0;

      .van-swipe__indicator--active{
        width: 14px;
        border-radius: 4px;
      }
    }
  }

  .van-swipe-item {
    transition: transform 0.5s ease;
    transform: scale(0.87);

    &.active {
      transform: scale(1);
    }
  }

  .card-item {
    position: relative;
    /* padding: 23px 0 0 18px;
    border: solid 0.5px var(--vip-active-color); */
    background-image: linear-gradient(120deg, #242424 -2%, #353535 44%, #3a3a3a 68%, #515151 100%);
    border-radius: 12px;
    overflow: hidden;

    .bargain {
      position: absolute;
      width: 80px;
      right: -13px;
      top: -16px;
    }

    .title {
      color: var(--vip-active-color);
      font-family: SSHeiFengTi;
      font-size: 21px;
      line-height: 24px;
      margin-bottom: 16px;
    }

    .tips {
      border-radius: 12px;
      border: solid 0.3px #ffb6bf;
      background-color: rgba(255, 220, 224, 0.16);
      line-height: 19.5px;
      padding: 2px 6px;
    }

    .price {
      margin-top: 10px;
      height: 31px;
      line-height: 1;

      .new {
        color: var(--dx-base14-color);
        font-size: 27px;
        margin-right: 8px;
      }
      .old {
        text-decoration: line-through;
        padding-bottom: 2px;
      }
    }
  }
}

.benefits {
  background: var(--bg-label);
  border-radius: 20px 20px 0 0;
  padding: 15px 20px 26.5px;

  .title {
    width: 195px;
    margin: 0 auto 20px;
  }

  .benefit-item {
    margin-bottom: 15px;

    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid;
      overflow: hidden;
    }

    .info {
      h3 {
        color: #8dbdff;
        line-height: 18px;
        font-size: 13px;
      }
    }
  }
}

.btn-group {
  height: 70px;
  padding: 13px 16px 13px 25.5px;
  background-color: #000;

  .price {
    color: var(--dx-video-title-color);

    span {
      color: var(--vip-active-color);
    }
  }

  :deep(.van-button) {
    width: 200px;
    height: 44px;
    border: none;
    border-radius: 20px;
    background-image: linear-gradient(102deg, #ffe391 0%, #ff9500 100%);
    color: var(--dx-base12-color);
    font-weight: 500;
  }
}
</style>
