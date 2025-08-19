<script setup lang="ts">
const activeTab = ref(0)

const { config } = storeToRefs(useGlobalStore())
</script>

<template>
  <div class="container">
    <dx-tabs
      v-model:active="activeTab"
      class="post-tabs text-lg"
      theme="line"
      center
    >
      <template #nav-left>
        <dx-link class="!absolute left-[3px] top-[3px] p-1" :to="`/post/publish?p_type=${activeTab}`">
          <img class="!h-auto !w-[45px]" src="~/assets/images/home/header/publishIcon.png">
        </dx-link>
      </template>
      <template #nav-right>
        <dx-link
          class="search-btn absolute right-1.5 top-1 py-0.5 pl-1.5"
          to="/search?_index=3"
        >
          <div class="h-[15px] w-[15px]">
            <img src="@assets/image-icons/search.png" alt="">
          </div>
        </dx-link>
      </template>
      <van-tab
        v-for="item in config.plaza"
        :key="item.type"
        :title="item.name"
        :name="item.p_type"
      >
        <post-tab :type="item.p_type" />
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="less">
.btn-renewal {
  width: 135px;
}
</style>

<style lang="postcss" scoped>
:deep(.post-tabs > .van-tabs__wrap) {
  --van-tabs-card-height: 52px;
}
</style>
