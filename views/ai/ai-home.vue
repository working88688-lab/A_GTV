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
    <dx-tabs v-model:active="activeTab" class="main-tabs" center theme="line" gap="8px">
      <template #nav-left>
        <nuxt-icon
          class="!absolute left-0 top-0 p-1.5 text-4xl"
          name="arrow-left"
          @click="$router.back"
        />
      </template>
      <template #nav-right>
        <dx-link :to="`/ai/record?_index=${activeTab}`" class="!absolute right-1.5 top-1  text-center text-tiny">
          <img class="!w-3 mx-auto" src="assets/image-icons/record.png" alt="icon">
          我的记录
        </dx-link>
      </template>
      <van-tab title="AI脱衣">
        <undressing />
      </van-tab>

      <van-tab title="AI换脸">
        <ai-face />
      </van-tab>
    </dx-tabs>

    <van-floating-bubble
      v-if="activeTab === 1"
      class="custom-face-bubble"
      style="--van-floating-bubble-border-radius: 0"
      magnetic="x"
      icon="chat"
    >
      <div class="flex-center h-[80px] w-full whitespace-nowrap text-sm" @click="to">
        <nuxt-icon name="upload" class="mr-0.5 text-2xl" />
        定制模版
      </div>
    </van-floating-bubble>
  </div>
</template>

<style lang="postcss" scoped>
.main-tabs {
  & > :deep(.van-tabs__wrap) {
    height: 60px;
  }
}
</style>
