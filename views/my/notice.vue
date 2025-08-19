<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" gap="8px" center>
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list v-if="key" class="px-2" api="api/system/getMsg" :params="tab.params">
          <template #item="{ item, index }">
            <notice-item :item="item"></notice-item>
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<script setup lang="ts">
const __ = useNuxtApp()

const tabs = [
  {
    title: '获赞',
    params: {
      type: 1
    }
  },
  {
    title: '关注',
    params: {
      type: 2
    }
  },
  {
    title: '系统',
    params: {
      type: 3
    }
  },
  {
    title: '评论',
    params: {
      type: 4
    }
  }
]

const { key, activeTab } = useKeepAlive({})
</script>
