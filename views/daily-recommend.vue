<script setup lang="ts">


const affect = ref(false)
const videoList = ref([
  {
    info: {title: "08-25推荐"},
    list: [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
    ]
  },
  {
    info: {title: "08-24推荐"},
    list: [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250729/2025072909591197416.jpeg", play_url: '', rating: 1967,duration_str: '11:11', title: '《完整版》抖音网红主播给金主秀身材，展示手艺活'},
    ]
  },
])

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchList<any>({
  api: 'api/dailyvideo/list',
  params: {},
  success() {

  },
})

function fetchData() {
  return execute({})
}

onMounted(function() {
  fetchData()
})
</script>

<template>
  <dx-list-view
    ref="list"
    :list-props="{
      loading: loading,
      isEnd: isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: false,
    }"
    :is-empty="false"
    :is-end="isEnd"
    :loading="affect"
  >
    <template #list>
      <div class="daily-wrapper">
        <div class="daily-list-box" v-for="item in videoList">
          <div class="daily-title">{{ item.info.title }}</div>
          <div class="daily-list">
            <feature-item v-for="el in item.list" :data="el" type="showFollow" :show-info="false" class="block mb-3.5"/>
          </div>
        </div>
      </div>
    </template>
  </dx-list-view>
</template>


<style lang="less" scoped>
.daily-wrapper {
  padding: 11px;

  .daily-title {
    text-align: center;
    width: 4rem;
    height: 0.8rem;
    background: url('~/assets/images/home/bg_daily_more_head.png') no-repeat;
    background-size: contain;
    background-position: center;
    margin: 0 auto;
    color: #2070ff;
    font-size: 0.48rem;
    font-weight: bold;
    margin-bottom: 0.4rem;
  }
}
</style>