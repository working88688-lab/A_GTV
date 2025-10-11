<script setup lang="ts">
const tabs = [
  {
    title: '发布成功',
    status: 'release',
    props: {
      isLink: false,
    },
  },
  {
    title: '审核中',
    status: 'verify',
    props: {
      isLink: true,
    },
  },

  {
    title: '未通过',
    status: 'refuse',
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
        <dx-hoc-list
          api="/api/community/my_post"
          :params="{ stat: tab.status }"
          :is-gtv="true"
          fields="post"
        >
          <template #item="{ item }">
            <post-item :key="item.id" :item="item" v-bind="tab.props" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>
