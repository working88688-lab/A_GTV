<script setup lang="ts">
const __ = useNuxtApp()

const { listData, loading, execute, isEmpty, isEnd } = useFetchList<any>({
  api: 'api/user/inviteList',
  immediate: true,
})
</script>

<template>
  <div class="container">
    <div class="user-common-list-header">
      <div class="user-common-list-item">
        昵称
      </div>
      <div class="user-common-list-item">
        推广级别
      </div>
      <div class="user-common-list-item">
        加入时间
      </div>
    </div>
    <div class="scroll-container">
      <dx-list
        v-model:loading="loading"
        :is-empty="isEmpty"
        :is-end="isEnd"
        :pullup="execute"
      >
        <template v-for="(item, index) in listData" :key="index">
          <div class="user-common-list">
            <div class="user-common-list-item">
              {{ item.nickname }}
            </div>
            <div class="user-common-list-item">
              {{ item.proxy_level }}
            </div>
            <div class="user-common-list-item">
              {{ item.created_at }}
            </div>
          </div>
        </template>
      </dx-list>
    </div>
  </div>
</template>

<style lang="less" scoped>
.user-common-list,
.user-common-list-header {
  width: 100%;
  height: 1.2rem;
  padding: 0 0.4rem;
  font-size: 0.35rem;
  display: flex;
  align-items: center;

  .user-common-list-item {
    flex: 1;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
