<!--
    desc: 搜索历史
    date: 2024.03.28
-->
<script setup lang="ts">
import { PageTabId, type ApiLike, type SearchCategoryItem, type RecommendItem, type SearchListState, type Result, type SearchHotRes } from '~/types';

const props = defineProps<{
  list?: string[]
}>()

const emit = defineEmits<{
  clear: []
  search: [e: string]
}>()
const __ = useNuxtApp()
const state = reactive<SearchListState>({
  category: [ ],
})

function onClearHistory() {
  if (props.list?.length) {
    __.$Alert({
      message: '确定删除搜索历史？',
      showCancelButton: true,
      theme: 'default',
    })
      .then(() => {
        emit('clear')
      })
      .catch(() => {})
  }
}

function onSearch(val: string) {
  emit('search', val)
}

function getData() {
  __.$Api.gtvHome.getSearchHot().then((res: Result<SearchHotRes>) => {
    state.category = res.data.list as SearchCategoryItem[]
  })
}

onBeforeMount(() => {
  getData()
})
</script>

<template>
  <dx-list>
    <div class="search-list">
      <div class="px-1.5 my-1.5">
        <div class="flex items-center mb-1.5">
          <div class="text-2xl">
            搜索历史
          </div>
          <div class="ml-auto" @click="onClearHistory">
            <van-icon name="delete-o" size="0.48rem" />
          </div>
        </div>
        <div class="flex flex-wrap">
          <div
            v-for="item in props.list"
            :key="item"
            class="search-item1"
            @click="onSearch(item)"
          >
            {{ item }}
          </div>
        </div>

        <dx-empty v-if="!props.list?.length" description="您还没有搜索过哟～" />
      </div>
      <div class="px-1.5" v-for="(item, i) in state.category" :key="`category-item-${i}`">
        <div class="search-title">
          <span>{{ item.name }}</span>
        </div>
        <div class="search-tag-box">
          <div
            v-for="(tag, y) in item.data"
            :key="`item_rm_${y}_${i}`"
            class="search-tag-item"
            @click="onSearch(tag)"
          >
            {{ tag }}
          </div>
        </div>
      </div>
    </div>
  </dx-list>
</template>

<style lang="postcss" scoped>
.search-list {
  color: var(--dx-base3-color);
}
.search-item1 {
  height: 0.64rem;
  margin-bottom: 0.32rem;
  padding: 0 0.22rem;
  background-color: var(--dx-base10-color);
  border-radius: 0.08rem;
  font-size: 0.35rem;
  color: var(--dx-base3-color);
  margin-right: 0.32rem;
}
.search-title {
  font-size: 0.48rem;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0.4rem 0;

  img {
    width: 0.427rem;
    height: 0.427rem;
  }
}

.search-tag-box {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;

  .search-tag-item {
    height: 0.64rem;
    margin-bottom: 0.32rem;
    padding: 0 0.22rem;
    background: var(--dx-base10-color);
    border-radius: 0.08rem;
    font-size: 0.35rem;
    margin-right: 0.32rem;
  }
}
:deep(.van-tabs__nav--line.van-tabs__nav--shrink) {
  padding: 0;
}
</style>
