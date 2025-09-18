<script setup lang="ts">
// const props = defineProps<{}>()
const route = useRoute()
const globalStore = useGlobalStore()

const tabList = [
  { id: 1, title: '呦呦' },
  { id: 2, title: '小学' },
  { id: 3, title: '初中' },
  { id: 4, title: '高中' },
]

const affect = ref(false)
const scrollPosition = ref({
  0: 0,
  1: 0,
  2: 0,
  3: 0,
  4: 0,
})
const { listData, execute, loading, refresh, isEnd, isEmpty } = useFetchGtvList<any>({
  api: 'api/tab/index',
  params: {},
  success() {
  },
})

const { key, activeTab } = useKeepAlive({
  reset() {
    activeTab.value = 0
  },
  active() {
    activeTab.value = Number(route.query.type) || 0
    fetchData()
  },
})

function onScroll(e: number) {
  // @ts-ignore
  scrollPosition.value[activeTab.value] = e
}
function onTabchange() {
  // console.log(activeTab.value);
  fetchData()
}
function fetchData() {
  return execute({})
}

onMounted(() => {
  // 设置标题
  globalStore.setNavbarTitle('正太')
})

onUnmounted(() => {
  globalStore.setNavbarTitle('')
})
</script>

<template>
  <div class="container">
    <dx-list-view
      ref="list"
      :key="key"
      :list-props="{
        loading,
        isEnd,
        pullDownRefresh: refresh,
        pullup: execute,
        showEnd: false,
        isEmpty: false,
      }"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :scroll-handler="onScroll"
      :loading="affect"
    >
      <template #header>
        <div class="ad"></div>
      </template>
      <template #tabs>
        <dx-tabs
          v-model:active="activeTab"
          type="card"
          class="shota-tab"
          center
          :sticky="false"
          @change="onTabchange"
        >
          <van-tab v-for="item in tabList" :title="item.title" />
        </dx-tabs>
      </template>
      <template #list>
        <!-- 列表 -->
        <video-list-cover class="px-1.5" :list="listData" :hide-info="true"/>
      </template>
    </dx-list-view>

    <!-- 悬浮窗 -->
    <div v-if="listData.length" class="vip-wrapper">
      <img src="~/assets/images/home/shota/vip.png" class="w-full" alt="">
      <dx-link class="btn-box" to="/my/recharge?type=0">
        <dx-button block round class="w-full btn">
          立即开通会员 解锁正太资源
        </dx-button>
      </dx-link>
    </div>
  </div>
</template>

<style lang="less" scoped>
.container {
  --van-tabs-card-height: 32px;

  .ad {
    height: 98.5px;
  }

  :deep(.tabs-stricky-bar) {
    position: inherit;
    padding: 0 12px;
  }

  :deep(.card-item-thumb) {
    margin-right: 0;
  }
}
.shota-tab {
  height: 40px;
  padding: 4px 5px;
  margin: 12.5px 0 10.5px;
  border-radius: 3.5px;
  background: #222333;

  :deep(.van-tabs__nav) {
    margin: 0;

    .van-tab--card{
      margin-right: 0;
      border-radius: 0;
      flex: 1;
      height: 100%;
      background-color: transparent;

      &.van-tab--active {
        border-radius: 3.5px;
        background-image: linear-gradient(to top, #36f, #4e3af9);
      }

      .van-tab__text {
        font-size: 15px;
      }
    }
  }
}

.vip-wrapper {
  .btn-box {
    display: block;
    padding: 14px 12.5px 21px;

    .btn {
      background-image: linear-gradient(to top, #36f, #4e3af9);

      :deep(.van-button__text) {
        font-size: 13px;
      }
    }
  }
}
</style>
