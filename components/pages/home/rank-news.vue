<template>
  <dx-list :pull-down-refresh="refresh" :loading="loading" :is-empty="isEmpty">
    <div v-for="(item, index) in data" :key="index" class="RankItem">
      <div class="RankItem-left">
        <span>{{ index + 1 }}</span>
        <dx-avatar :item="item" />
        <div class="RankItem-left-name">
          <p>{{ item.nickname }}</p>
          <span>{{ item.date }}</span>
        </div>
      </div>
      <dx-btn-follow :attention="item?.is_attention" :uid="item?.uuid">
        <template #default="{ text, follow }">
          <dx-button
            :class="{
              is_follow: follow
            }"
            round
            class="RankItem-btn"
          >
            {{ text }}
          </dx-button>
        </template>
      </dx-btn-follow>
    </div>
  </dx-list>
</template>

<script setup lang="ts">
import type { UserInfo } from '~/types'

const __ = useNuxtApp()
const { data, isEmpty, loading, refresh } = useFetchList<UserInfo>({
  api: 'api/club/newestRank',
  params: {
    page: 1
  },
  immediate: true
})
</script>

<style lang="less" scoped>
.RankItem {
  display: flex;
  align-items: center;
  padding: 0.3rem 0.6rem;
  .RankItem-left {
    display: flex;
    align-items: center;
    flex: 1;
    & > span {
      color: var(--dx-base1-color);
      font-size: 0.4rem;
      margin-right: 10px;
    }
    .RankItem-left-name {
      margin-left: 6px;
      display: flex;
      flex-direction: column;
      p {
        color: var(--dx-title-color);
        font-size: 0.4rem;
        max-width: 4.5rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      span {
        color: var(--dx-base2-color);
        font-size: 0.3rem;
      }
    }
  }
  .RankItem-btn {
    width: 2.2rem;
    height: 0.7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 0.3rem;
    border-radius: 0.4rem;
    background-image: linear-gradient(to right, red, #f13e5d);
  }
  .RankItem-btn-join {
    background-color: #c5c5c5;
    background-image: none;
  }
}
</style>
