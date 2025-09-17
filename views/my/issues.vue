<script setup lang="ts">
const __ = useNuxtApp()
const selectItem = ref<any>({})
const { config } = storeToRefs(useGlobalStore())
const { value: layer, open: showLayer, close: closeLayer } = useBoolean()
const { data } = useGtvFetch<any>({
  api: '/api/helper/list',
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
  <div v-if="key" :key="key" class="container p-1.5">
    <dx-list>
      <div class="help-item flex" v-for="(item, index) in data" :key="index">
        <div class="help-num">Q{{ index + 1 }}</div>
        <div class="flex-1">
          <h3 class="help-question">{{ item.question }}</h3>
          <p class="text-normal text-base8 mt-2.1">{{ item.answer }}</p>
        </div>
      </div>
    </dx-list>

    <div class="px-2  my-1">
      <dx-button block round size="large" @click="onNavigate">
        无法解决？联系客服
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

<style lang="postcss" scoped>
.help-item {
  padding: 0.56rem 0;
  border-bottom: 1px solid rgba(235, 235, 235, 0.2);

  .help-num {
    width: 27px;
    height: 23px;
    background: url("~/assets/images/my/num_bg.png") no-repeat;
    background-size: 100% 100%;
    color: #ffffff;
    text-align: center;
    padding-top: 4px;
    font-size: 12px;
    margin-right: 15px;
    line-height: 1;
  }

  .help-question {
    font-size: 17px;
    line-height: 23px;
  }
}
</style>
