<!--
    desc: 搜索结果
    date: 2024.03.28
-->
<script setup lang="ts">
const __ = useNuxtApp()
const search_ref = ref()

const searchValue = ref()
const route = useRoute()

const params = computed(() => ({ kwy: searchValue.value, limit: 15 }))

function onSearch(value: string) {
  if (!value) {
    return
  }
  searchValue.value = value
}

function onTrack(data: any) {
  __.$Tracker.trackKeywordSearch({
    keyword: searchValue.value,
    search_result_count: data.count
  })
}

const { key, activeTab } = useKeepAlive({
  reset: () => {
    searchValue.value = ''
  },
  active: () => {
    const value = route.query.keyword
    searchValue.value = value

    nextTick(() => {
      search_ref.value?.set_value(value)
    })
    const _index = Number(route.query._index)
    if (activeTab.value !== _index) {
      activeTab.value = _index
    }
  },
})

onMounted(() => {
  nextTick(() => {
    search_ref.value?.set_value(route.query.keyword)
  })
})
</script>

<template>
  <div :key="key" class="container">
    <div class="flex items-center py-1 pr-2.2">
      <van-icon
        class="py-1 px-1"
        name="arrow-left"
        size="0.6rem"
        @click="$router.back"
      />
      <app-search ref="search_ref" class="flex-1" @search="onSearch" />
    </div>

    <div class="scroll-container">
      <dx-tabs
        :key="searchValue"
        v-model:active="activeTab"
        class="text-medium"
        shrink
        theme="line"
        gap="7.5px"
      >
        <van-tab title="视频">
          <dx-hoc-list
            class="dx-grid-1 mt-[7.5px]"
            api="api/search/mv"
            :on-track
            :params="params"
          >
            <template #item="{ item, index, items }">
              <report-click-item :data="{
                event: 'keyword_click',
                keyword: searchValue,
                click_item_type_key: 'video',
                click_item_type_name: '视频',
                click_item_id: item.id,
                click_position: index,
                stopPropagation: true
              }">
                <video-card-h
                  :key="item.id"
                  :list="items"
                  :item="item"
                  :index="index"
                />
              </report-click-item>
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="耽美">
          <dx-hoc-list
            class="dx-grid-1"
            api="api/search/topic"
            :on-track
            :params="params"
          >
            <template #item="{ item, index }">
              <report-click-item :data="{
                event: 'keyword_click',
                keyword: searchValue,
                click_item_type_key: 'danmei',
                click_item_type_name: '耽美',
                click_item_id: item.id,
                click_position: index,
                stopPropagation: true
              }">
                <episodes-item-h :id="item.id" :key="item.id" :item="item" />
              </report-click-item>
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="用户">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="api/search/user"
            :on-track
            :params="{ kwy: searchValue }"
          >
            <template #item="{ item, index }">
              <report-click-item :data="{
                event: 'keyword_click',
                keyword: searchValue,
                click_item_type_key: 'user',
                click_item_type_name: '用户',
                click_item_id: item.id,
                click_position: index
              }">
                <user-item
                  :key="item.id"
                  :index="index"
                  :is-follow="item.is_attention"
                  :item="item"
                />
              </report-click-item>
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  /* --van-padding-md: 0 10px; */
}

:deep(.van-tab) {
  padding: 0 10px;

  .van-tab__text {
    font-size: 15px;
  }
}
</style>
