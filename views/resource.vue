<script setup lang="ts">
const activeTab = ref(0)

const get_search_type = computed(() => {
  return {
    0: 5,
    1: 6,
    2: 7,
    3: 8,
    4: 9,
  }[activeTab.value]
})
</script>

<template>
  <div class="container">
    <dx-tabs
      v-model:active="activeTab"
      center
      theme="line"
      class="top-tabs text-lg"
    >
      <template #nav-right>
        <dx-link
          class="search-btn absolute right-0 top-1 py-0.5 pl-1.5 pr-1.5"
          :to="`/search?_index=${get_search_type}`"
        >
          <div class="h-[15px] w-[15px]">
            <img src="@assets/image-icons/search.png" alt="">
          </div>
        </dx-link>
      </template>
      <van-tab title="黄游">
        <game-tab />
      </van-tab>
      <van-tab title="小说">
        <novel-tab :active="activeTab === 1" />
      </van-tab>
      <van-tab title="漫画">
        <comic-tab />
      </van-tab>
      <van-tab title="色图">
        <picture-tab :active="activeTab === 3" />
      </van-tab>
      <van-tab title="有声">
        <audio-tab :active="activeTab === 4" />
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>
.dx-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.25rem;
  padding-left: 0.32rem;
  padding-right: 0.32rem;
}
</style>
