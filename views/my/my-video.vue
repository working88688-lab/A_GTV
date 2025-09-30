<script setup lang="ts">
const search_value = ref('')
const tabs = [
  {
    title: '上架中',
    api: 'api/works/release',
  },
  {
    title: '待审核',
    api: 'api/works/wait',
  },
  {
    title: '未通过',
    api: 'api/works/reject',
  },
  {
    title: '已下架',
    api: 'api/works/hide',
  },
]

function search(val: string) {
  search_value.value = val
}

function filter(item: any) {
  return item.title.includes(search_value.value)
}

const { key, activeTab } = useKeepAlive({
  reset() {
    activeTab.value = 0
  },
  active() {},
  effect() {},
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div class="scroll-container">
      <dx-tabs
        v-model:active="activeTab"
        theme="line"
        static
        gap="18px"
      >
        <van-tab v-for="tab in tabs" :key="tab.api" :title="tab.title">
          <dx-search @search="search" />
          <dx-hoc-list
            :api="tab.api"
            :is-gtv="true"
            :filter="filter"
            class="dx-grid-2 px-2.2 gap-[7px]"
          >
            <template #item="{ item }">
              <video-item
                :key="item.id"
                :type="0"
                show-top
                :item="item"
                :is-link="false"
              >
                <template v-if="activeTab === 1 || activeTab === 2" #icon>
                  <div class="video-status">
                    {{ activeTab === 1 ? '待审核' : '未通过' }}
                  </div>
                </template>
              </video-item>
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </div>

    <dx-link to="/video/publish" class="btn-group">
      <dx-button class="w-full" round>
        发布视频
      </dx-button>
    </dx-link>
  </div>
</template>

<style lang="less" scoped>
.container {

  .video-status {
    position: absolute;
    right: 4px;
    top: 4px;
     width: 42px;
    height: 16px;
    flex-grow: 0;
    font-size: 10px;
    line-height: 16px;
    text-align: center;
    border-radius: 10px;
    background-color: rgba(0, 0, 0, 0.5);
    color: #ff5f57;
  }

  .btn-group {
    padding: 26.5px 16px 50px;

    :deep(.van-button) {
      border: none;
      background-image: var(--btn-linear-gradient-bg);

      .van-button__text {
        font-size: 16px;
      }
    }
  }
}
</style>
