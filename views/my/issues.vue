<script setup lang="ts">
const __ = useNuxtApp()
const selectItem = ref<any>({})
const { config } = storeToRefs(useGlobalStore())
const { value: layer, open: showLayer, close: closeLayer } = useBoolean()
const { data } = useMyFetch<any>({
  api: '/api/system/helpFeedbackList',
  immediate: true,
})

function onSelect(_item: any) {
  selectItem.value = _item
  showLayer()
}

function onNavigate() {
  __.$NavigateTo('/user/customer')
}

const { key } = useKeepAlive({
  reset() {
    closeLayer()
  },
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-navbar
      title="在线客服"
      :border="false"
      left-arrow
      @click-right="() => __.$Utils.onWinOpen(config.config.official_group[0].url)"
    >
      <template #right>
        <span class="text-primary">加入官方群</span>
      </template>
    </dx-navbar>
    <div class="scroll-container overflow-auto">
      <div v-for="(item, index) in data" :key="index">
        <p class="bg-[#404040] px-2 py-1 text-2xl text-white">
          {{ item.name }}
        </p>
        <div
          v-for="(rule, _index) in item.items"
          :key="_index"
          class="mb-0.5 px-2 py-1.5"
          @click="onSelect(rule)"
        >
          {{ rule.question }} >>
        </div>
      </div>
    </div>

    <div class="px-2  my-1">
      <dx-button block @click="onNavigate">
        在线客服
      </dx-button>
    </div>
    <van-popup
      v-model:show="layer"
      close-on-click-overlay
      position="right"
      :style="{ height: '100%', width: '100% !important' }"
      :lock-scroll="false"
    >
      <van-nav-bar
        title="问题详情"
        :border="false"
        left-arrow
        @click-left="closeLayer"
      />
      <div class="mx-1 bg-[#404040] p-2 text-center">
        <h4 class="text-2xl text-white">
          {{ selectItem.question }}
        </h4>
        <p class="my-1 text-left text-xl text-base4">
          {{ selectItem.answer }}
        </p>
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss" scoped></style>
