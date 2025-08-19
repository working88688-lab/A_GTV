<script setup lang="ts">
const { api = 'api/community/home', type = 0 } = defineProps<{
  api?: string
  type?: number
}>()

const { post_sort_tab } = useGlobalStore()

function isFollow(name: string) {
  return name === '关注'
}

const topicRef = useTemplateRef('topic')
function refreshCallBack() {
  topicRef.value?.refresh?.()
}
</script>

<template>
  <dx-tab-view
    :api="api"
    gap="0"
    label-key="name"
    :params="{ p_type: type }"
  >
    <template #tab="{ tab }">
      <dx-resource-list
        :api="tab.api_list"
        :loading-when-refresh="false"
        :tabs="post_sort_tab"
        :params="tab.params_list"
        :fetch-props="{ fields: 'posts' }"
        sort-key="tag"
        :show-top-banner="false"
        :show-top-runner="false"
        :refresh-call-back
      >
        <template #config>
          <post-topic-items ref="topic" :api="tab.api_topic" :params="tab.params_topic" />
        </template>
        <template #list="{ items }">
          <div class="dx-grid-1">
            <post-item v-for="item in items" :key="item.id" :item="item" />
          </div>
        </template>
      </dx-resource-list>
    </template>
  </dx-tab-view>
</template>

<style lang="postcss" scoped>
.cover-item {
  width: 110px;
  height: 45px;
  border-radius: 4px;
  overflow: hidden;
  &:after {
    content: '';
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.4);
  }
}
</style>
