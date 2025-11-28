<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-12-02 18:47:35
 * @Description: 首页tab
-->

<script setup lang="ts">
const __ = useNuxtApp()
const showAd = ref(true)
const show_16_grid_ad = ref(false)
const globalStore = useGlobalStore()
const { config, hasShowHomeNotice } = storeToRefs(globalStore)
/**
 * 状态声明
 */

const showOfficialNewsDialog = ref(false)
const adsShowIndex = ref(0)

// 事件
function officialDialogClose() {
  showOfficialNewsDialog.value = false
}

function onAdlDialogClose() {
  adsShowIndex.value += 1
  if (adsShowIndex.value === config.value.pop_ads_v2?.length) {
    adsShowIndex.value += 1
    if(config.value.apps?.length) {
      show_16_grid_ad.value = true
    } else {
      globalStore.updateHomeNoticeStatus()

      if (globalStore.config.maintain_tips && globalStore.config.maintain_switch === '1') {
        setTimeout(() => {
          showOfficialNewsDialog.value = true
        }, 300)
      }
    }
  }
}

function on_grid_ad_close() {
  show_16_grid_ad.value = false
  globalStore.updateHomeNoticeStatus()

  if (globalStore.config.maintain_tips && globalStore.config.maintain_switch === '1') {
    setTimeout(() => {
      showOfficialNewsDialog.value = true
    }, 300)
  }
}

// 更新菜单(底部)
function onNavToAppCenter() {
  showOfficialNewsDialog.value = false
  nextTick(() => {
    __.$NavigateTo(`/my/app-center`)
  })
}

onDeactivated(() => {
  showAd.value = false
})

onActivated(() => {
  showAd.value = true
})

// 初始入口
onBeforeMount(async () => {
  if (!config.value?.pop_ads_v2?.length) {
    // 无广告：优先显示16宫格，其次显示官方消息
    if (config.value?.apps?.length) {
      setTimeout(() => {
        show_16_grid_ad.value = true
      }, 500)
    }
    else if (globalStore.config.maintain_tips && globalStore.config.maintain_switch === '1') {
      setTimeout(() => {
        showOfficialNewsDialog.value = true
      }, 500)
    }
  }
})
</script>

<template>
  <div ref="containerRef" class="container">
    <!-- 搜索  start -->
    <search-bar />
    <!-- 搜索  end -->
    <!-- 轮播列表 start -->
    <feature-tab />
    <!-- 轮播列表 end -->
    <!-- gif广告 start -->
    <activity-popup
      v-for="(item, index) in config?.pop_ads_v2"
      :key="index"
      :item="item"
      :show="!hasShowHomeNotice && showAd && adsShowIndex === index"
      class="active-dialog"
      :close-on-click-overlay="false"
      @close="onAdlDialogClose"
    />
    <!-- gif广告 end -->
    <!-- 16宫格 -->
    <activity-popup
      v-if="config?.apps?.length"
      :item="config?.apps"
      :type="2"
      :show="show_16_grid_ad"
      class="active-dialog"
      :close-on-click-overlay="false"
      @close="on_grid_ad_close"
    />
    <!-- 官方消息dialog start -->
    <official-dialog
      v-model:show="showOfficialNewsDialog"
      class="offical-dialog"
      :lock-scroll="false"
      close-on-click-overlay
      :content="config?.maintain_tips"
      @close="onNavToAppCenter"
      @confirm="officialDialogClose"
    />
    <!-- 官方消息dialog end -->
  </div>
</template>
