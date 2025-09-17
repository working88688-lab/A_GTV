<script setup lang="ts">
const __ = useNuxtApp()

const { listData, loading, execute, isEmpty, isEnd } = useFetchGtvList<any>({
  api: 'api/proxy/userInviteList',
  immediate: true,
})
</script>

<template>
  <div class="container">
    <div class="user-common-list-header">
      <div class="user-common-list-item">
        用户名
      </div>
      <div class="user-common-list-item">
        注册日期
      </div>
      <div class="user-common-list-item">
        状态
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
              {{ item.regdate_str.split(' ')[0] }}
            </div>
            <div class="user-common-list-item">
              {{ item.is_reg === 0 ? '未注册' : '已注册' }}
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
  color: #625f7b;
  font-size: 0.4rem;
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
