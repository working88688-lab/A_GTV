<script setup lang="ts">
const __ = useNuxtApp()

const tabs = [
  {
    title: '待审核',
    status: 0,
    props: {
      isLink: false,
    },
  },
  {
    title: '已发布',
    status: 1,
    props: {
      isLink: true,
    },
  },

  {
    title: '审核失败',
    status: 2,
    props: {
      isLink: false,
    },
  },
]

const { key, activeTab } = useKeepAlive()
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" class="dx-grid-1">
      <van-tab v-for="tab in tabs" :key="tab.status" :title="tab.title">
        <dx-hoc-list api="api/community/my_release_posts" :params="{ status: tab.status }">
          <template #item="{ item }">
            <post-item :key="item.id" :item="item" v-bind="tab.props" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
