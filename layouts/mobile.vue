<!--
    desc: 通用布局
    date: 2023.03.20
-->
<script lang="ts" setup>
import type { PayPopupOptions } from '~/types'

const _route = useRoute()

const { on_buy, show_buy, show_share } = useBuy()

const payConfig = ref({
  type: 'mv',
} as PayPopupOptions)

// 状态声明
const top = computed(() => {
  return Reflect.has(_route?.meta ?? {}, 'title')
})
const bottom = computed(() => _route?.meta?.bottom ?? false)

const pageTheme = computed(() => {
  return _route?.meta?.theme?.page ?? {}
})

useEmitterListener('pay', (_config) => {
  payConfig.value = {
    ..._config,
  }
  on_buy(_config._type === 2)
})
</script>

<template>
  <!-- 通用布局 start -->
  <div id="dx-container" :style="pageTheme">
    <!-- 头部导航 start -->
    <div v-show="top" class="dx-header">
      <dx-mobile-topbar />
    </div>
    <!-- 头部导航 end -->

    <!-- 缓存页面 start -->
    <div class="dx-main" :class="{ 'header': top, 'footer': bottom, 'header-footer': top && bottom }">
      <div class="main-container">
        <slot />
      </div>
      <dx-open-app v-show="bottom" />
    </div>
    <!-- 缓存页面 end -->

    <!-- 底部导航 start -->
    <div class="main-footer flex-shrink-0">
      <dx-mobile-tabbar v-show="bottom" />
    </div>
    <!-- 底部导航 end -->

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-bind="payConfig"
      v-model:show="show_buy"
      @pay:success="payConfig.onPay"
    />
    <dx-share-popup v-model:show="show_share" :type="payConfig.vip_type || payConfig.type" show-cancel />
  </div>
</template>

<style lang="less" scoped>
#dx-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  z-index: 1;
  background-color: var(--dx-container-color);
  background-image: url(~/assets/images/banner.png);
  background-position: top center;
  background-repeat: no-repeat;
  background-size: contain;
  max-width: var(--device-width);
  color: #fff;
  .dx-header {
    background-color: var(--default-background-color);

    .nav-top-bar {
      height: var(--default-mobile-header-height);
      margin: 0 auto;

      .van-nav-bar__placeholder {
        height: var(--van-nav-bar-height);
      }
    }

    :deep(.van-nav-bar__content) {
      .van-nav-bar__title {
        font-weight: inherit;
      }
    }
  }

  .dx-main {
    width: 100%;
    overflow: auto;
    height: 100%;
    flex: 1;
    position: relative;
    .main-container {
      width: 100%;
      height: 100%;
    }
  }
}

// 底部导航 start
.van-tabbar-item__icon img {
  width: 2.55rem;
  height: 2.55rem;
}
// 底部导航 end
.main-footer {
  transform: translate3d(0px,0px,0px);
  will-change: transform;
}
</style>
