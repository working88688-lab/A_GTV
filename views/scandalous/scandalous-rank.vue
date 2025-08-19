<script setup lang="ts">
const tabs = [
  {
    title: '日榜',
    cycle: 'day',
  },
  {
    title: '周榜',
    cycle: 'week',
  },
  {
    title: '月榜',
    cycle: 'month',
  },
  {
    title: '总榜',
    cycle: 'total',
  },
]

const { key, activeTab } = useKeepAlive({

})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" center gap="6px">
      <van-tab v-for="tab in tabs" :title="tab.title">
        <dx-hoc-list class="dx-grid-1 pb-2" api="api/contents/rank_list" :pullup="false" :params="{ cycle: tab.cycle }">
          <template #item="{ item }">
            <scandalous-list-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style scoped>

</style>
