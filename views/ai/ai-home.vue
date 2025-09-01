<script setup lang="ts">
const route = useRoute()

const { activeTab } = useUrlTab()
const { key } = useKeepAlive({
  effect() {
    const { _index = 0 } = route.query
    activeTab.value = Number(_index) || 0
  },
})

const router = useRouter()
const dynamicStore = useDynamicStore()
function to() {
  dynamicStore.update_cache(CACHE_KEY.AI_FACE, {} as any)
  router.push(`/ai/replace-face?&title=定制模板`)
}
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <van-nav-bar title="AI换脸" left-arrow :border="false" @click-left="router.back">
      <template #right>
        <dx-link :to="`/ai/record?_index=${activeTab}`" class="text-center text-tiny">
          <img class="!w-3 mx-auto" src="assets/image-icons/record.png" alt="icon">
          我的记录
        </dx-link>
      </template>
    </van-nav-bar>

    <!-- AI换脸 -->
    <ai-face />

    <van-floating-bubble
      class="custom-face-bubble"
      style="--van-floating-bubble-border-radius: 0"
      magnetic="x"
      icon="chat"
    >
      <div class="flex-center h-[80px] w-full whitespace-nowrap text-normal" @click="to">
        <nuxt-icon name="upload" class="mr-0.5 text-4xl" />
        定制模版
      </div>
    </van-floating-bubble>
  </div>
</template>

<style lang="postcss" scoped>
.main-tabs {
  & > :deep(.van-tabs__wrap) {
    height: 44px;
  }

  :deep(& > .van-tabs__wrap) {

     .van-tab--active {
      transform: scale(1);
      color: #fff;

      .van-tab__text {
        font-size: 17px;
        font-weight: normal;
      }

     }
  }
}
</style>
