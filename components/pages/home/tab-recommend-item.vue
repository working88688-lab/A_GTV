<script setup lang="ts">
import type { ApiLike, TabItem, VideoItem } from '~/types';

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const __ = useNuxtApp()
const globalStore = useGlobalStore()

// 模拟数据
const hotList = [
  {id: 123, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共30集"},
  {id: 124, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共40集"},
  {id: 125, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共5集"},
  {id: 126, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共8集"},
  {id: 127, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共8集"},
  {id: 128, image_url: 'https://new.gvcmom.cn/new/xiao/20210925/2021092503065774965.jpeg', title: '色0约炮系列', tip: "共8集"},
]
const rankList = [
  {
    name: "热门榜",
    type: "gv"
  },
  {
    name: "剧集榜",
    type: "tv"
  },
  {
    name: "达人榜",
    type: "user"
  },
]

const restData = computed(() => result.value.data)

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    // restData.value = result.value.data
    console.log(result.value, 999);
  },
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGvtApi({ url, method: 'post' })
}

function fetchData() {
  return execute({
    ...(props.item?.params ?? {}),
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
      :is-empty="isEmpty"
      :pull-down-refresh="refresh"
    >
      <!-- 广告 -->
      <dx-ads v-if="restData?.ads?.length" :list="restData?.ads" />
      <!-- 金刚区 -->
      <recommend-type :items="restData?.widget" class="mb-2.2"/>

      <!-- 精选推荐 -->
      <template v-if="restData">
        <dx-more-link more-text="查看更多" to="/daily-recommend">
          <template #title>
            <b class="text-white mr-1.5 text-normal">{{ restData.mei_ri?.name || '' }}</b>
            <span class="text-base6 text-sm">{{ restData.mei_ri?.subName || '' }}</span>
          </template>
        </dx-more-link>
        <!-- 精选推荐列表 -->
        <video-list-cover v-if="restData?.mei_ri?.item?.length" class="mt-1.5" :list="restData?.mei_ri.item"/>
      </template>

      <!-- 热门剧集 -->
      <dx-more-link more-text="查看更多" to="/filter-page?type=0">
        <template #title>
          <b class="text-white mr-1.5 text-normal">热门剧集</b>
        </template>
      </dx-more-link>
      <!-- 热门剧集list -->
      <dx-x-list :scrollbar="false" class="mt-1.5">
        <div class="hot-series flex">
          <dx-stack-link :id="item.id" class="hot-item" v-for="item in restData.hot_topic.item">
            <dx-cover class="card_item_thumb mr-1" :poster="item.image_url">
              <div class="hot-info text-sm flex text-base3">{{ item.tip }}</div>
            </dx-cover>
            <div class="hot-title text-base3">{{ item.title }}</div>
          </dx-stack-link>
        </div>
      </dx-x-list>

      <!-- 榜单 -->
      <rankings :data="restData.rank" class="mt-2.5"/>

      <!-- 广告 -->
      <dx-ads v-if="restData?.banner?.length" :list="restData?.banner" class="mt-2.5"/>

      <!-- 遍历list -->
      <div class="recommend-wrapper mt-2.5">
        <dx-more-link to="/daily-recommend">
          <template #title>
            <b class="text-white mr-1.5 text-normal">全网热搜</b>
          </template>
        </dx-more-link>
        <video-list-cover class="mt-2" :list="listData.slice(0,4)"/>
        <div class="btn-box"></div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.hot-series {
  gap: 9px;

  .hot-item {
    width: 91px;

    .card_item_thumb {
      position: relative;
      width: 100%;
      border-radius: 6px;

      .hot-info {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 30px;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
        padding: 0 10.5px;
        text-align: right;
        align-items: center;
        justify-content: flex-end;
      }
    }

    .hot-title {
      padding: 0.23rem 0;
      font-size: 0.347rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}

.recommend-wrapper {
  :deep(.dx-more-link--title) {
    padding-left: 0;

    &::before {
      display: none;
    }
  }
}
</style>