<script setup lang="ts">
const props = defineProps<{
  activeTab?: number | string | undefined
}>()

const tab_state = ref(0)
const {
  data,
  execute: fetchData,
} = useMyFetch({
  api: '/api/community/follow_topics',
})
</script>

<template>
  <dx-tabs
    v-model:active="tab_state"
    class="text-medium mt-1 post-follow-tab"
    gap="8px"
    shrink
    theme="line"
    stop-propagation
    @click-tab="fetchData"
  >
    <van-tab title="用户" :key="0" name="0">
      <dx-resource-list
        v-if="props.activeTab === -1"
        use-page
        api="/api/community/follow_user_post"
        :loading-when-refresh="false"
        fields="list"
        :show-top-banner="false"
        :show-top-runner="false"
      >
        <template #list="{ items }">
          <div class="dx-grid-1">
            <post-item v-for="item in items" :key="item.id" :item="item" />
          </div>
        </template>
      </dx-resource-list>
    </van-tab>
    <van-tab title="话题" :key="1" :name="1">
      <post-topic-items v-if="data && data.list && data.list.length" class="py-[16px]" :data="data" data-key="list" />
      <dx-empty v-else />
    </van-tab>
  </dx-tabs>
</template>

<style lang="postcss" scoped>
.post-follow-tab{
  :deep(.van-tabs__wrap){
    height: 36px;
    padding: 0 16px;
    box-sizing: border-box;
    overflow: hidden;
    .van-tabs__nav{
      width: 100%;
      padding: 0;
      box-sizing: border-box;
      overflow: hidden;
      justify-content: space-around;
      .van-tab{
        width: 40%;
        height: 30px;
        line-height: 30px;
        padding: 0;
        margin-top: 1px;
        text-align: center;
        &.van-tab--active{
          border-radius: 15px;
          border: 1px solid var(--van-tab-active-text-color);
          box-sizing: border-box;
        }
      }
    }
    .van-tabs__line{
      display: none;
    }
  }
}
</style>
