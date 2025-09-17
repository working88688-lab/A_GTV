<script setup lang="ts">
import mhIcon from '@assets/images/resource/tab/ic-mh.png'
import mhIconActive from '@assets/images/resource/tab/ic-mh-sele.png'
import dmIcon from '@assets/images/resource/tab/ic-dm.png'
import dmIconActive from '@assets/images/resource/tab/ic-dm-sele.png'
import xsIcon from '@assets/images/resource/tab/ic-xs.png'
import xsIconActive from '@assets/images/resource/tab/ic-xs-sele.png'
const activeTab = ref(0)

const get_search_type = computed(() => {
  return {
    0: 7,
    1: 9,
    2: 8
  }[activeTab.value]
})
</script>

<template>
  <div class="container">
    <dx-tabs
      v-model:active="activeTab"
      center
      theme="line"
      class="top-tabs text-lg"
      line-width="0"
    >
      <template #nav-right>
        <dx-link
          class="search-btn absolute right-0 top-1 py-0.5 pl-1.5 pr-1.5"
          :to="`/search?_index=${get_search_type}`"
        >
          <div class="h-[20px] w-[20px]">
            <img src="@assets/images/resource/tab/ic-ss.png" alt="">
          </div>
        </dx-link>
      </template>
<!--      <van-tab title="黄游">-->
<!--        <game-tab />-->
<!--      </van-tab>-->
      <van-tab>
        <template #title>
          <img class="resource-tab-image" alt="漫画" :src="activeTab === 0 ? mhIconActive : mhIcon"/>
        </template>
        <comic-tab />
      </van-tab>
      <van-tab>
        <template #title>
          <img class="resource-tab-image" alt="动漫" :src="activeTab === 1 ? dmIconActive : dmIcon"/>
        </template>
        <anime-tab :active="activeTab === 1" />
      </van-tab>
      <van-tab>
        <template #title>
          <img class="resource-tab-image" alt="小说" :src="activeTab === 2 ? xsIconActive : xsIcon"/>
        </template>
        <novel-tab :active="activeTab === 2" />
      </van-tab>
<!--      <van-tab title="色图">-->
<!--        <picture-tab :active="activeTab === 3" />-->
<!--      </van-tab>-->
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.resource-tab-image{
  width: 48px;
  height: 30px;
}
</style>
