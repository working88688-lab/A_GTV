<!--
    desc: 搜索历史
    date: 2024.03.28
-->
<script setup lang="ts">
import { PageTabId, type ApiLike, type SearchCategoryItem, type RecommendItem, type SearchListState } from '~/types';

const props = defineProps<{
  list?: string[]
}>()

const emit = defineEmits<{
  clear: []
  search: [e: string]
}>()
const __ = useNuxtApp()
const state = reactive<SearchListState>({
  hotSearch: [],
  recommend: [],
  rankingList: [],

  pageTab: [
    {
      title: '视频',
      id: PageTabId.Video
    },
    {
      title: '剧集',
      id: PageTabId.Juji
    },
    {
      title: '用户',
      id: PageTabId.User
    }
  ],
  category: [
    {
      name: "热门搜索",
      data: ["李爱庆", "帅哥"]
    },
    {
      name: "全網熱搜",
      data: ["约炮", "宿舍"] 
    }
  ],
  pageStatus: 2,
  pageTabActive: 1
})
function onTip() {
  __.$Alert({
    message: '请下载安卓APP使用上传和认证功能！',
  })
}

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

// 标签点击事件
function handleTagClick(tag: SearchCategoryItem) {
  console.log(tag)
}

const hotWord = __.$Api.createApi({
  url: 'api/MvSearch/hotWord',
})

const singleStyle = __.$Api.createApi({
  url: 'api/MvSearch/singleStyle',
})

const searchHot = __.$Api.createApi({
  url: 'api/search/conf',
})

async function getData() {
  const [hots, tags] = await Promise.all([hotWord({}), singleStyle({})])
  state.hotSearch = [...hots.data]
  state.recommend = [...tags.data]
  // const res = await searchHot({})
  // console.log(res, 9)
  // state.category = res.data
}

// search list
function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
}
const { listData, execute, loading, refresh, result, isEmpty, isEnd } = useFetchList<RecommendItem>({
  api: getCurrentTabData('') as unknown as ApiLike,
  params: { },
  success() {
    
  },
  immediate: true,
})

onBeforeMount(() => {
  getData()
})
</script>

<template>
  <dx-list>
    <div class="search-list">
      <template v-if="state.pageStatus === 1">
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
              @click="handleTagClick(tag)"
            >
              {{ tag }}
            </div>
          </div>
        </div>
      </template>
      <!-- 查询结果页面 -->
      <template v-else>
        <dx-tabs v-model="state.pageTabActive" shrink>
          <template #nav-bottom>
            <dx-spin v-show="loading" size="0.6rem" class="my-2 text-center" />

            <dx-empty v-if="isError" />
          </template>
          <van-tab 
            v-for="item in state.pageTab" 
            :title="item.title"
          >
            <dx-list 
              v-model:loading="loading"
              :pullup="execute"
              :is-end
              :is-empty="isEmpty"
              :is-ready="!loading"
              :pull-down-refresh="refresh"
            >
              <div class="video-card-box" v-for="item in listData">
                <video-card v-if="state.pageTabActive === PageTabId.Video" :data="item"/>
                <juji-card v-if="state.pageTabActive === PageTabId.Juji" :data="item"/>
                <user-card v-if="state.pageTabActive === PageTabId.User" :data="item"/>
              </div>
            </dx-list>
          </van-tab>
        </dx-tabs>
      </template>
    </div>
  </dx-list>
</template>

<style lang="postcss" scoped>
.search-list {
  color: var(--dx-base3-color);
}
.search-item1 {
  background-color: var(--dx-base1-color);
  font-size: 0.34667rem;
  padding: 0.17rem 0.4rem;
  margin-bottom: 0.16rem;
  margin-right: 0.16rem;
  border-radius: 0.10667rem;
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
