<script setup lang="ts">
// const props = defineProps<{}>()
const globalStore = useGlobalStore()
const route = useRoute()
const { mv_nag_tab } = storeToRefs(globalStore)
const sort = ref(mv_nag_tab.value?.[0].name)

useKeepAlive({
  active() {
    // 设置标题
    globalStore.setNavbarTitle(route.query?.title as string || '')
  },
  reset() {
    globalStore.setNavbarTitle('')
  },
})
</script>

<template>
  <div class="container">
    <dx-tabs
      v-model:active="sort"
      theme="line"
      center
      class="tab"
      gap="18px"
    >
      <van-tab v-for="item in mv_nag_tab" :title="item.name" :name="item.sort">
        <!-- 列表 -->
        <dx-hoc-list
          api="api/tabnew/list_tab_mv"
          :params="{
            construct_id: route.query.construct_id,
            sort: item.sort,
          }"
          :is-gtv="true"
          class="dx-grid-2 px-2.2"
        >
          <template #item="{ item: el }">
            <video-item :key="el.id" :item="el" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped>
.tab {
  :deep(.van-tabs__nav) {
    padding-left: 0;
  }
}
</style>
