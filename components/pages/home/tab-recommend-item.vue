<script setup lang="ts">
import type { ApiLike, RecommendList, TabItem } from '~/types'

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()
const __ = useNuxtApp()

const videoList = ref<RecommendList[]>([])
const { execute, loading, refresh, result, isEnd, page } = useFetchGtvList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    videoList.value = result.value.data.items
  },
})

const restData = computed(() => result.value.data)
// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGtvApi({ url, method: 'post' })
}
function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
  })
}
// huan
function handlePage(item: RecommendList) {
  page.page = Number(page.page) + 1

  const params = {
    tabId: item.tabId,
    page: page.page,
  }
  __.$Api.gtvHome.getHomeByCat(params).then((res) => {
    // console.log(res);
    const { list } = res.data
    if (list.length) {
      item.item = list
    }
  })
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="container px-2.2">
    <dx-list
      v-model:loading="loading"
      :pullup="execute"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <!-- 广告 -->
      <dx-ads v-if="restData?.ads?.length" class="mt-2.5" :list="restData?.ads" />
      <!-- 金刚区 -->
      <recommend-type :items="restData?.widget" class="mb-2.2" />

      <!-- 精选推荐 -->
      <dx-more-link more-text="查看更多" to="/home/daily-recommend">
        <template #title>
          <b class="text-white mr-1.5 text-normal">{{ restData?.mei_ri?.name || '' }}</b>
          <span class="text-base6 text-sm">{{ restData?.mei_ri?.subName || '' }}</span>
        </template>
      </dx-more-link>
      <!-- 精选推荐列表 -->
      <video-list-cover v-if="restData?.mei_ri?.item?.length" class="mt-1.5" :list="restData?.mei_ri.item" />

      <!-- 热门剧集 -->
      <template v-if="restData?.hot_topic?.item?.length">
        <dx-more-link class="mt-1.5" more-text="查看更多" to="/home/filter-page?type=0">
          <template #title>
            <b class="text-white mr-1.5 text-normal">热门剧集</b>
          </template>
        </dx-more-link>
        <!-- 热门剧集list -->
        <dx-x-list :scrollbar="false" class="mt-1.5">
          <div class="hot-series flex">
            <episodes-item v-for="el in restData.hot_topic.item" :item="el" />
          </div>
        </dx-x-list>
      </template>

      <!-- 榜单 -->
      <rankings :data="restData?.rank" class="mt-2.5" />

      <!-- 广告 -->
      <dx-ads v-if="restData?.ads?.length" :list="restData?.ads" class="mt-2.5"/>

      <!-- 遍历list -->
      <div v-for="el in videoList" :key="`${el.type}-${el.tabId}`" class="recommend-wrapper">
        <dx-more-link :to="`/home/recommend?tabId=${el.tabId}&${format_url_params({ name: el.name })}`">
          <template #title>
            <b class="text-white mr-1.5 text-normal">
              {{ el.name }}
            </b>
          </template>
        </dx-more-link>
        <video-list-cover class="mt-2" :list="el.item" />
        <div class="btn-box mt-2.5 flex justify-between text-xl">
          <dx-link to="/" class="flex-1 flex-center recommend-btn vip">
            <img src="~/assets/images/home/recommend/btn-vip.png" alt="">
            <span>开通VIP免费看</span>
          </dx-link>
          <div class="flex-1 flex-center recommend-btn change" @click="handlePage(el)">
            <img src="~/assets/images/home/recommend/btn-change.png" alt="">
            <span>换一换</span>
          </div>
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.hot-series {
  gap: 9px;
}

.recommend-wrapper {
  :deep(.dx-more-link--title) {
    padding-left: 0;

    &::before {
      display: none;
    }
  }

  .btn-box {
    gap: 13px;

    .recommend-btn {
      height: 40px;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 4px;
      padding: 10px 0;
      object-fit: contain;
      border-radius: 20px;
      border: solid 0.5px rgba(141, 189, 255, 0.17);

      img {
        width: 32px;
        height: 32px;
      }
    }

    .vip {
      color: var(--vip-active-color);
      background-image: linear-gradient(to left, rgba(255, 218, 51, 0.1), rgba(255, 184, 0, 0.3) 0%);
    }

    .change {
      color: var(--dx-base6-color);
      background-color: #2e2e2e;
    }
  }
}
</style>
