<script setup lang="ts">
import type { DailyList } from '~/types'

const affect = ref(false)
const videoList = ref<DailyList[]>([])

const { execute, loading, refresh, result, isEnd, isEmpty, page } = useFetchGtvList<any>({
  api: 'api/dailyvideo/list',
  params: {},
  success() {
    const data = result.value.data
    if (page.page === 1) {
      videoList.value = [data]
    }
    else {
      videoList.value?.push(data)
    }
  },
})

function fetchData() {
  return execute({})
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <dx-list-view
    ref="list"
    :list-props="{
      loading,
      isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
    :loading="affect"
  >
    <template #list>
      <div class="daily-wrapper">
        <div v-for="item in videoList" :key="item.info.id" class="daily-list-box">
          <div class="daily-title">{{ item.info.title }}</div>
          <div class="daily-list">
            <feature-item
              v-for="el in item.list"
              :data="el"
              type="showFollow"
              :show-info="false"
              class="block mb-3.5"
            />
          </div>
        </div>
      </div>
    </template>
  </dx-list-view>
</template>

<style lang="less" scoped>
.daily-wrapper {
  padding: 0 11px 11px;

  .daily-title {
    text-align: center;
    width: 4rem;
    height: 0.8rem;
    background: url('~/assets/images/home/bg_daily_more_head.png') no-repeat;
    background-size: contain;
    background-position: center;
    margin: 0 auto;
    color: var(--dx-primary-color);
    font-size: 0.48rem;
    font-weight: bold;
    margin-bottom: 0.4rem;
  }
}
</style>
