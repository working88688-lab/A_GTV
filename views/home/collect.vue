<script setup lang="ts">
const tabs = [
  {
    title: '最新',
    params: {
      sort: 'new',
      size: 10,
    },
  },
  {
    title: '最热',
    params: {
      sort: 'hot',
      size: 10,
    },
  },
]

const { key, activeTab } = useKeepAlive({})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" center>
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list
          v-if="key"
          class="dx-grid-1"
          api="api/compilation/list"
          :params="tab.params"
        >
          <template #item="{ item }">
            <collect-cover :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
