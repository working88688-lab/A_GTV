<!--
    desc: 搜索结果
    date: 2024.03.28
-->
<script setup lang="ts">
const search_ref = ref()

const searchValue = ref()
const route = useRoute()

function onSearch(value: string) {
  if (!value) {
    return
  }
  searchValue.value = value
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
    <div class="flex items-center py-1">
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
      >
        <van-tab title="长视频">
          <dx-hoc-list class="dx-grid-1" api="api/MvSearch/search" :params="{ keyword: searchValue, type: 'long' }">
            <template #item="{ item, index, items }">
              <video-item
                :key="item.id"
                :list="items"
                :item="item"
                :index="index"
              />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="短视频">
          <dx-hoc-list class="dx-grid-2" api="api/MvSearch/search" :params="{ keyword: searchValue, type: 'small' }">
            <template #item="{ item, index, items, page }">
              <video-tiktok-item
                :key="item.id"
                :list="items"
                :item="item"
                :index="index"
                show-title
                api="api/MvSearch/search"
                :params="{
                  keyword: searchValue, type: 'small', page,
                }"
                field-path="data.list"
              />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="黑料">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="api/contents/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <scandalous-list-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>

        <van-tab title="圈子">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="api/community/search"
            :params="{ word: searchValue, p_type: 0 }"
          >
            <template #item="{ item }">
              <post-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="用户">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="api/MvSearch/searchCreator"
            :params="{ keyword: searchValue }"
          >
            <template #item="{ item, index }">
              <user-item
                :key="item.id"
                :index="index"
                :is-follow="item.is_follow"
                :item="item"
              />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="黄游">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-2"
            api="/api/porngame/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <game-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="小说">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="/api/novel/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <novel-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="漫画">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-3"
            api="api/book/search"
            :params="{ kwy: searchValue, size: 18 }"
          >
            <template #item="{ item }">
              <cartoon-item :key="item.id" :size="4.1" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="色图">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-2"
            api="/api/picture/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <sexy-photo-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>

        <van-tab title="有声">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-2"
            api="api/audio/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <audio-item :key="item.id" :item="item" />
            </template>
          </dx-hoc-list>
        </van-tab>

        <van-tab title="精选合集">
          <dx-hoc-list
            v-if="searchValue"
            class="dx-grid-1"
            api="api/compilation/search"
            :params="{ word: searchValue }"
          >
            <template #item="{ item }">
              <collect-cover :key="item.id" :item="item" />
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
