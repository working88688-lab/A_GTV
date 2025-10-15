<template>
  <div class="container">
    <div class="user-common-list-header">
      <div class="user-common-list-item">时间</div>
      <div class="user-common-list-item">状态</div>
      <div class="user-common-list-item">金额</div>
    </div>
    <div class="scroll-container">
      <dx-list v-model:loading="loading" :is-empty="isEmpty" :is-end="isEnd" :pullup="execute">
        <template v-for="(item, index) in listData" :key="index">
          <div class="user-common-list">
            <div class="user-common-list-item">{{ item?.created_at_str || '' }}</div>
            <div class="user-common-list-item">{{ item?.status_str || '' }}</div>
            <div class="user-common-list-item">{{ item?.amount || '' }}</div>
          </div>
        </template>
      </dx-list>
    </div>
  </div>
</template>

<script setup lang="ts">
const __ = useNuxtApp()
const { listData, loading, isEnd, isEmpty, execute } = useFetchGtvList<any>({
  api: '/api/users/myWithDrawList',
  immediate: true
})
</script>

<style lang="postcss" scoped>
.user-common-list,
.user-common-list-header {
  width: 100%;
  height: 1.2rem;
  padding: 0 0.4rem;
  font-size: 0.35rem;
  color: #333;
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

.user-common-list-header {
  .user-common-list-item {
    color: var(--dx-base2-color);
  }
}

</style>
