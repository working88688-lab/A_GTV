<template>
  <div class="container" :key="key" v-if="key">
    <van-nav-bar
      title="收支明细"
      @click-right="$router.push('/share/index')"
      :border="false"
      left-arrow
      @click-left="$router.back"
    >
      <template #right>
        <span class="font-bold text-primary">马上赚钱</span>
      </template>
    </van-nav-bar>
    <van-dropdown-menu>
      <van-dropdown-item v-model="filter.value" :options="filterOptions" />
    </van-dropdown-menu>
    <div class="flex-1 overflow-auto">
      <dx-hoc-list api="api/user/coinsDetail" class="dx-grid-1" :params="{ type: filter.value }">
        <template #item="{ item }">
            <div
              :key="item.id"
              class="van-hairline--bottom rounded-sm bg-base2 p-2 last:mb-0"
            >
              <div class="flex items-center justify-between text-default">
                <div>
                  <div >{{ item.memo }}</div>
                  <div class="text-sm text-base3">{{ item.created_at }}</div>
                </div>
                <span class="text-4xl text-primary">{{ item.coins }}</span>
              </div>
            </div>
        </template>
      </dx-hoc-list>
     
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Consumption } from '~/types';

const filter = reactive({
  value: 0
})
const filterOptions = [
  {
    text: '全部明细',
    value: 0
  },
  {
    text: '收入',
    value: 1
  },
  {
    text: '支出',
    value: 2
  }
]

const { key } = useKeepAlive({

})
</script>

<style scoped></style>
