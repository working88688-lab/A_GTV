<script setup lang="ts">
import type { DanMeiItem, DanMeiListItem } from "@types";

const props = defineProps<{
  data: DanMeiListItem
}>()
const col3Type = ['near_topic', 'play_count', 'like_count']


function getCurrentId(item: DanMeiItem) {
  if (item.mv_id_ary.length) {
    return item.mv_id_ary[0]
  }
  return item.id
}

</script>

<template>
  <!-- 顶部tab详情列表 start-->
  <template v-if="data.type === 'topic'">
    <dx-stack-link :id="getCurrentId(item)" class="flex gap-x-[10px] py-0 px-[10px] mt-[15px]" v-for="item in data.item">
      <dx-image class="topic_recommend_left rounded-sm" :src="item.image_url" />
      <div class="flex-1 overflow-hidden flex flex-col justify-between py-[5px] text-[12px] ">
        <div class="w-full truncate line-clamp-2 text-base3">{{ item.title }}</div>
        <span class="w-[max-content] text-base3 py-[3px] px-[5px] bg-base10 rounded-[2px]">{{item.type}}</span>
        <dx-avatar-info is-link size="1" :item="item.user" :avatar-props="{avatarKey: 'avatar_url'}" />
      </div>
    </dx-stack-link>
  </template>
  <!-- 顶部tab详情列表 end-->
  <!-- 最新更新 热播剧集 最赞剧集 start-->
  <template v-if="col3Type.includes(data.type)">
    <dx-more-link class="mt-1.5" more-text="查看更多" :to="`/home/filter-page?type=0&label=order&value=${data.type ==='near_topic' ? '' : data.type}`">
      <template #title>
        <b class="text-white mr-1.5 text-normal">{{data.name}}</b>
      </template>
    </dx-more-link>
    <dx-x-list :scrollbar="false" class="mt-1.5">
      <div class="near-series flex" :class="{'flex-wrap': data.type !== 'near_topic'}">
        <dx-stack-link :id="getCurrentId(item)" class="near-item" v-for="item in data.item">
          <div class="near-cover">
            <dx-image class="dx-cover-poster rounded-sm" :src="item.image_url" />
            <div class="danmei-item-info text-sm flex text-base3">{{  data.type !== 'near_topic'? `更新至${item.video_count}集` : item.tip }}</div>
          </div>
          <div class="danmei-item-title text-base3">{{ item.title }}</div>
        </dx-stack-link>
      </div>
    </dx-x-list>
  </template>
  <!-- 最新更新 end -->
  <!-- 猜你喜欢 start-->
  <template v-else-if="data.type === 'guess_topic'">
    <dx-more-link class="mt-1.5" more-text="查看更多">
      <template #title>
        <b class="text-white mr-1.5 text-normal">{{data.name}}</b>
      </template>
    </dx-more-link>
    <div class="recommend_box mt-1.5" >
      <dx-stack-link :id="getCurrentId(item)" class="recommend_item" v-for="item in data.item">
        <div class="recommend_thumb">
          <dx-image class="dx-cover-poster rounded-sm" :src="item.image_url" />
          <div class="danmei-item-info text-sm flex text-base3">{{  `更新至${item.video_count}集` }}</div>
        </div>
        <div class="danmei-item-title text-base3">{{ item.title }}</div>
      </dx-stack-link>
    </div>
  </template>
  <!-- 猜你喜欢 end-->
</template>

<style scoped lang="less">
.topic_recommend_left{
  width: 110px;
  height: 136px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
}
.near-series {
  gap: 0 6.5px;
  
  .near-item {
    width: 110px;

    .near-cover {
      position: relative;
      width: 110px;
      height: 144px;
      overflow: hidden;
      border-radius: 6px;
    }

  }
}
.danmei-item-title{
  padding: 8.5px 0;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.danmei-item-info {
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
.recommend_box{
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.recommend_item {
  display: flex;
  flex-direction: column;
  width: 168px;
  border-radius: 6px;
  overflow: hidden;
}
.recommend_thumb {
  position: relative;
  height: 278px;
  overflow: hidden;
}
</style>
