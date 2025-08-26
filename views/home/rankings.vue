<script setup lang="ts">
import { Rankings } from '~/types';


const route = useRoute()
const tabList = [
  {
    title: "热门榜",
    name: Rankings.GV,
    id: 1
  },
  {
    title: "剧集榜",
    name: Rankings.TV,
    id: 2
  },
  {
    title: "达人榜",
    name: Rankings.USER,
    id: 3
  }
];
const subTabList = [
  {
    title: "日榜",
    id: 1,
    type: "day"
  },
  {
    title: "周榜",
    id: 2,
    type: "week"
  },
  {
    title: "月榜",
    id: 3,
    type: "month"
  }
];


const activeTab = ref<string>(Rankings.TV)
const activeSubTab = ref(0)
onMounted(() => {
  activeTab.value = (route.query.type || Rankings.TV) as string
})
</script>

<template>
  <div class="container relative">
    <dx-tabs v-model:active="activeTab" theme="line">
      <van-tab v-for="tab in tabList" :title="tab.title" :name="tab.name">
         <dx-tabs v-model:active="activeSubTab" theme="line">
            <van-tab v-for="sub in subTabList" :title="sub.title">
              <page-rankings :tab="tab" :sub-tab="sub"/>
            </van-tab>
          </dx-tabs>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped></style>