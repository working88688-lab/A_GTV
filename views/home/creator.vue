<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" class="dx-tabs dx-tabs--bottom">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          class="px-1"
          :pullup="false"
          :show-end="false"
          api="api/ranklist/getCreatorRank"
          :params="tab.params"
        >
          <template #item="{ item, index }">
            <rank-list-item :index="index" :key="index" :item="item"></rank-list-item>
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<script setup lang="ts">
const { key, activeTab } = useKeepAlive({})

const __ = useNuxtApp()
const tabs = [
  {
    title: '日榜',
    params: {
      type: 'daily',
      size: 10
    }
  },
  {
    title: '周榜',
    params: {
      type: 'week',
      size: 10
    }
  },
  {
    title: '月榜',
    params: {
      type: 'mothly',
      size: 10
    }
  }
]
</script>

<style scoped></style>
