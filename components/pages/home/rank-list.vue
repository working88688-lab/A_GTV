<script setup lang="ts">
import type { UserInfo } from '~/types'

const __ = useNuxtApp()
const { data } = useFetchList<UserInfo>({
  api: 'api/ranklist/getCreatorRank',
  params: {
    type: 'mothly',
    page: 1,
  },
  immediate: true,
})
function onNavigateToTablent() {
  __.$NavigateTo('/home/creator')
}
</script>

<template>
  <van-swipe
    class="my-2"
    :stop-propagation="false"
    :touchable="false"
    autoplay="2500"
    :show-indicators="false"
    vertical
  >
    <van-swipe-item @click="onNavigateToTablent">
      <div class="rank-list flex items-center justify-between rounded p-1">
        <div class="tanlent_left">
          <div class="icon">
            <img src="~/assets/images/home/ranklogo.png">
          </div>
          <span>上榜名单</span>
        </div>
        <div class="tanlent_right">
          <div v-for="(item, iindex) in data?.slice(0, 3)" :key="iindex" class="tanlent_right_avatar">
            <dx-avatar :item="item" :is-link="false" />
          </div>
          <van-icon name="arrow" />
        </div>
      </div>
    </van-swipe-item>
  </van-swipe>
</template>

<style lang="less" scoped>
.no-hammers {
  width: 24px;
  height: 24px;
}
.rank-list {
  height: 58px;
  background: var(--dx-base2-color);
}
.tanlent_left {
  .icon {
    margin-right: 0.26rem;
    display: inline-block;
    width: 0.64rem;
    height: 0.64rem;
    background-color: transparent;
    vertical-align: middle;
  }
  span {
    vertical-align: middle;
    font-family: PingFangSC;
  }
}
.tanlent_right {
  display: flex;
  align-items: center;
  .tanlent_right_avatar_icon {
    width: 8px;
    height: 16px;
  }
  .tanlent_right_avatar {
    background-color: transparent;
    margin-right: 0.24rem;
    display: inline-block;
    vertical-align: middle;
    border-radius: 50%;
    overflow: hidden;
  }
  .tanlent_right_avatar:nth-child(1) {
    border: 1px solid #ffe11a;
  }
  .tanlent_right_avatar:nth-child(2) {
    border: 1px solid #abb5bd;
  }
  .tanlent_right_avatar:nth-child(3) {
    border: 1px solid #dea56f;
  }
}
</style>
