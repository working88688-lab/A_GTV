<script setup lang="ts">
import sqIcon from '@assets/images/post/tab/ic-sq.png'
import sqIconActive from '@assets/images/post/tab/ic-sq-a.png'
import zyIcon from '@assets/images/post/tab/ic-zy.png'
import zyIconActive from '@assets/images/post/tab/ic-zy-a.png'

const activeTab = ref(0)

</script>

<template>
  <div class="container">
    <dx-tabs
      v-model:active="activeTab"
      class="post-tabs text-lg"
      theme="line"
      center
    >
      <template #nav-right>
        <dx-link
          class="search-btn absolute right-1.5 top-1 py-0.5 pl-1.5"
          to="/search?_index=3"
        >
          <div class="h-[15px] w-[15px]">
            <img src="@assets/images/resource/tab/ic-ss.png" alt="">
          </div>
        </dx-link>
      </template>
      <van-tab>
        <template #title>
          <img class="w-[48px] h-[30px]" alt="社区" :src="activeTab === 0 ? sqIconActive : sqIcon"/>
        </template>
        <post-tab :active="activeTab === 0"/>
      </van-tab>
      <van-tab>
        <template #title>
          <img class="w-[48px] h-[30px]" alt="资源" :src="activeTab === 1 ? zyIconActive : zyIcon"/>
        </template>
        <post-resource />
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less">
.btn-renewal {
  width: 135px;
}
</style>

<style lang="postcss" scoped>
:deep(.post-tabs > .van-tabs__wrap) {
  --van-tabs-card-height: 52px;
}
</style>
