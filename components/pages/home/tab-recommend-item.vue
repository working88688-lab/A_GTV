<script setup lang="ts">
import type { ApiLike, TabItem, VideoItem } from '~/types';

const props = defineProps<{
  item: TabItem
  active?: boolean
  type?: string
}>()

const __ = useNuxtApp()
const globalStore = useGlobalStore()
const restData = ref()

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
    list: [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
    ],
    name: "热门榜",
    type: "gv"
  },
  {
    list: [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
    ],
    name: "剧集榜",
    type: "tv"
  },
  {
    list: [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
    ],
    name: "达人榜",
    type: "user"
  },
]

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: getCurrentTabData(props.item.api) as unknown as ApiLike,
  params: {
    ...(props.item?.params ?? {}),
  },
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
    console.log(result.value);
    console.log(listData);
    
    
  },
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createApi({ url, method: 'post' })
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
      <focus-list v-if="restData?.idol?.length" :items="restData.idol" />
      <!-- 广告 -->
      <dx-ads v-if="restData?.banner?.length" :list="restData?.banner" />
      <!-- 金刚区 -->
      <recommend-type :items="restData?.widget" class="mb-2.2"/>

      <!-- 精选推荐 -->
      <dx-more-link more-text="查看更多">
        <template #title>
          <b class="text-white mr-1.5 text-normal">精选推荐</b>
          <span class="text-base6 text-sm">09-14 日已更新</span>
        </template>
      </dx-more-link>
      <!-- 精选推荐列表 -->
      <video-list-cover class="mt-1.5" :list="listData.slice(0,8)"/>

      <!-- 热门剧集 -->
      <dx-more-link more-text="查看更多">
        <template #title>
          <b class="text-white mr-1.5 text-normal">热门剧集</b>
        </template>
      </dx-more-link>
      <!-- 热门剧集list -->
      <dx-x-list :scrollbar="false" class="mt-1.5">
        <div class="hot-series flex">
          <dx-stack-link :id="item.id" class="hot-item" v-for="item in hotList">
            <dx-cover class="card_item_thumb mr-1" :poster="item.image_url">
              <div class="hot-info text-sm flex text-base3">{{ item.tip }}</div>
            </dx-cover>
            <div class="hot-title text-base3">{{ item.title }}</div>
          </dx-stack-link>
        </div>
      </dx-x-list>

      <!-- 榜单 -->
      <dx-x-list :scrollbar="false" class="mt-2.5">
        <div class="remen-list">
          <div class="king-item" v-for="item in rankList">
            <dx-more-link more-text="查看更多">
              <template #title>
                <b class="text-white mr-1.5 text-normal">{{ item.name }}</b>
              </template>
            </dx-more-link>
            <div class="king-list-box">
              
            </div>
          </div>
        </div>
      </dx-x-list>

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

.remen-list {
  display: flex;
  gap: 10px;

  .king-item {
    width: 274px;
  }
}
</style>