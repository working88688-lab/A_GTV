<script setup lang="ts">
const __ = useNuxtApp()

const faceTab = ref(0)
const closingTab = ref(0)
const magicTab = ref(0)
const route = useRoute()
const router = useRouter()
const dynamicStore = useDynamicStore()
const TABS = [
  {
    title: '已完成',
    poster: 'face_thumb',
    params: {
      status: 2,
    },
  },
  {
    title: '处理中',
    poster: 'ground',
    params: {
      status: 1,
    },
  },

  {
    title: '失败',
    poster: 'ground',
    params: {
      status: 3,
    },
  },
]

const MAGIC_TABS = [
  {
    title: '已完成',
    poster: 'thumb',
    params: {
      status: 2,
    },
  },
  {
    title: '处理中',
    poster: 'thumb',
    params: {
      status: 1,
    },
  },

  {
    title: '失败',
    poster: 'thumb',
    params: {
      status: 3,
    },
  },
]

const CLOSING_TABS = [
  {
    title: '已完成',
    poster: 'strip_thumb',
    params: {
      status: 2,
    },
  },
  {
    title: '处理中',
    poster: 'thumb',
    params: {
      status: 1,
    },
  },

  {
    title: '失败',
    poster: 'thumb',
    params: {
      status: 3,
    },
  },
]

function on_download(url: string) {
  onWinOpen(__.$GlobalObject._CACHE_IMAGES_MAPS?.[url]?.url)
}

function preview_image(item: any, status: number, type?: number) {
  dynamicStore.update_cache(CACHE_KEY.PREVIEW_AI_FACE, item)
  if (status === 2) {
    router.push(`/ai/preview-face?type=${type}`)
  }
}

function previewVideo(url: string, poster: string, status: number) {
  if (status === 2) {
    router.push(`/embedPlayer?url=${url}&poster=${poster}&title=视频播放`)
  }
}
const { key, activeTab } = useKeepAlive({
  reset() {
    closingTab.value = 0
    faceTab.value = 0
    activeTab.value = 0
  },

  active() {
    activeTab.value = Number(route.query._index)
    route.query._index = ''
    const query = { ...route.query } // 复制当前查询参数
    delete query._index // 删除指定参数
    router.replace({ query }) // 更新 URL，不添加历史记录
  },
})
</script>

<template>
  <div :key="key" class="container">
    <van-nav-bar
      title="我的记录"
      left-arrow
      :border="false"
      @click-left="router.back"
    />
    <dx-tabs v-model:active="activeTab" gap="0.1rem" shrink theme="line">
      <van-tab title="AI魔法" class="pt-1.5">
        <dx-tabs
          v-model:active="magicTab"
          center
          line-width="0"
          class="tab-item cocoon"
          gap="0.1rem"
        >
          <van-tab v-for="tab in MAGIC_TABS" :key="tab.title" :title="tab.title">
            <dx-hoc-list class="dx-grid-2" api="api/aimagic/my_generate_video" :params="tab.params">
              <template #item="{ item }">
                <div>
                  <dx-cover
                    class="aspect-h-5 aspect-w-4"
                    :class="`status${tab.params.status}`"
                    :poster="item[tab.poster]"
                    @click="previewVideo(item.video, item.thumb, tab.params.status)"
                  >
                    <div class="absolute left-0 top-0 w-full h-full">
                      <div v-if="tab.params.status === 2" class="w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/play.png"
                          alt=""
                        >
                      </div>
                      <div v-if="tab.params.status === 1" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/loading.png"
                          alt=""
                        >
                      </div>
                      <div v-if="tab.params.status === 3" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/error.png"
                          alt=""
                        >
                      </div>
                    </div>
                  </dx-cover>
                  <div class="my-0.5 truncate text-sm">
                    {{ item.status === 2 ? "生成" : '提交' }}时间：{{ item.created_at }}
                  </div>
                </div>
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </van-tab>
      <van-tab title="AI去衣" class="pt-1.5">
        <dx-tabs
          v-model:active="closingTab"
          center
          line-width="0"
          class="tab-item cocoon"
          gap="0.1rem"
        >
          <van-tab v-for="tab in CLOSING_TABS" :key="tab.title" :title="tab.title">
            <dx-hoc-list class="dx-grid-2" api="api/ai/my_strip" :params="tab.params">
              <template #item="{ item }">
                <div>
                  <dx-cover
                    class="aspect-h-5 aspect-w-4"
                    :poster="item[tab.poster]"
                    :class="`status${tab.params.status}`"
                    @click="preview_image(item, tab.params.status, 1)"
                  >
                    <div v-if="tab.params.status === 2" class="flex-center absolute bottom-0.5 left-0 z-10 right-0">
                      <dx-button
                        class="w-[60px]"
                        size="mini"
                        round
                        color="var(--dx-primary-color)"
                        @click.stop="on_download(item.strip_thumb)"
                      >
                        保存
                      </dx-button>
                    </div>

                    <div class="absolute left-0 top-0 w-full h-full">
                      <!-- <div v-if="tab.params.status === 2" class="w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/play.png"
                          alt=""
                        >
                      </div> -->
                      <div v-if="tab.params.status === 1" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/loading.png"
                          alt=""
                        >
                      </div>
                      <div v-if="tab.params.status === 3" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/error.png"
                          alt=""
                        >
                      </div>
                    </div>
                  </dx-cover>
                  <div class="my-0.5 truncate text-sm">
                    {{ item.status === 2 ? "生成" : '提交' }}时间：{{ item.created_at }}
                  </div>
                </div>
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </van-tab>
      <van-tab title="图片换脸" class="pt-1.5">
        <dx-tabs
          v-model:active="faceTab"
          center
          line-width="0"
          class="tab-item cocoon"
          gap="0.1rem"
        >
          <van-tab v-for="tab in TABS" :key="tab.title" :title="tab.title">
            <dx-hoc-list class="dx-grid-2" api="api/ai/my_face" :params="tab.params">
              <template #item="{ item }">
                <div>
                  <dx-cover
                    class="aspect-h-5 aspect-w-4"
                    :poster="item[tab.poster]"
                    :class="`status${tab.params.status}`"
                    @click="preview_image(item, tab.params.status, 2)"
                  >
                    <div v-if="tab.params.status === 2" class="flex-center absolute bottom-0.5 left-0 right-0">
                      <dx-button
                        class="w-[60px]"
                        size="mini"
                        color="var(--dx-primary-color)"
                        @click.stop="on_download(item.face_thumb)"
                      >
                        保存
                      </dx-button>
                    </div>

                    <div class="absolute left-0 top-0 w-full h-full">
                      <div v-if="tab.params.status === 1" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/loading.png"
                          alt=""
                        >
                      </div>
                      <div v-if="tab.params.status === 3" class="dx-mask w-full h-full">
                        <img
                          class="absolute left-1/2 top-1/2 translate-50 size-4 cursor-pointer"
                          src="~/assets/image-icons/ai/error.png"
                          alt=""
                        >
                      </div>
                    </div>
                  </dx-cover>
                  <div class="my-0.5 truncate text-sm">
                    {{ item.status === 2 ? "生成" : '提交' }}时间：{{ item.created_at }}
                  </div>
                </div>
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less" scoped>
  .container {
  :deep(.dx-tabs){
    &.cocoon {
      .van-tabs__nav {
        gap: 0.48rem;
        align-items: center;
        // margin-top: 0.34rem;

        .van-tab--active {
          opacity: 1;
        }
      }

      .van-tab__panel {
        padding-top: 0.42rem;
      }
      .van-tab {
        opacity: 0.3;
        color: #fff;
        height: 0.58rem;
        border-radius: 1.6rem;
        background-color: var(--dx-primary-color);

        .van-tab__text {
          line-height: 0.58rem;
          font-size: 0.4rem;
          font-weight: 400;
        }
      }

      .status1 .dx-image--element,
      .status3 .dx-image--element {
        filter: blur(5px);
      }
    }
  }

  }
</style>
