<script setup lang="ts">
const restData = ref({
  top_tip: '',
  tip: '',
})
const params = reactive({
  city: '全国',
  size: 1000,
})
const showLocation = ref(false)

function onSuccess(result: any) {
  restData.value.top_tip = result.data.top_tip
  restData.value.tip = result.data.tip
}
function showCityPicker() {
  showLocation.value = true
}

const { data, execute: onOpen } = useMyFetch<any>({
  api: 'api/girl/list_area',
})

function onChange(_city: string) {
  params.city = _city
}

const { key, activeTab } = useKeepAlive({})

// const publishPage = computed(() => {
//   return activeTab.value === 0 ? '/dating/certify' : '/nude/publish'
// })
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" center>
      <template #nav-left>
        <nuxt-icon
          class="!absolute z-10 text-white left-0 top-0 p-1.5 text-4xl"
          name="arrow-left"
          @click="$router.back"
        />
      </template>
      <!-- <van-tab title="约炮">
        <div class="container">
          <div class="flex items-center px-1 flex-shrink-0 mb-1">
            <div class="text-xl">
              官方直营
            </div>
            <div class="text-sm text-base3 ml-0.5">
              {{ restData.tip }}
            </div>
            <div class="searchHeader-location ml-auto" @click="showCityPicker">
              <van-icon name="location-o" size="0.5rem" />
              <span class="text-base4">{{ params.city }}</span>
            </div>
          </div>
          <div class="scroll-container">
            <dx-hoc-list
              class="dx-grid-1"
              api="api/girl/list_filter"
              :params="{ sort: '', ...params }"
              :success="onSuccess"
            >
              <template #nav="{ data }">
                <div class="px-1">
                  <dx-ads :list="data?.banner" />
                </div>
              </template>
              <template #item="{ item }">
                <yuepao-item :key="item.id" :item="item" />
              </template>
            </dx-hoc-list>
          </div>
        </div>
      </van-tab> -->

      <van-tab title="裸聊">
        <nude-tab />
      </van-tab>
    </dx-tabs>

    <dx-location
      v-model:show="showLocation"
      class="flex-initial"
      :hots="data.hot"
      :items="data.list"
      @change="onChange"
      @open="onOpen"
    />
  </div>
</template>

<style lang="postcss" scoped>
.searchHeader-location {
  display: flex;
  align-content: center;
  align-items: center;
  img {
    width: 13px;
    height: 13px;
  }

  span {
    font-size: 14px;
    margin-left: 0.1rem;
  }
}

.searchHeader-post {
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: center;
  justify-items: center;
  width: 2rem;

  span {
    &:first-child {
      color: white;
      font-size: 14px;
      position: relative;
      top: -0.06rem;
    }

    &:last-child {
      color: #c5c5c5;
      font-size: 14px;
      margin-left: 0.1rem;
    }
  }
}
</style>
