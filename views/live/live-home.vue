<script setup lang="ts">
const tabRef = ref()

const { key } = useKeepAlive()

function onClickCell(index: number) {
  tabRef.value?.scrollTo(index + 1)
}
</script>

<template>
  <div class="container">
    <dx-tab-view
      v-if="key"
      ref="tabRef"
      label-key="name"
      gap="0px"
      default-key="isDefault"
      api="/api/live/nav"
      :is-gtv="true"
    >
      <template #tab="{ tab }">
        <dx-hoc-list
          v-if="tab.type === 1"
          api="api/live/index"
          fields="lives"
          class="dx-grid-2 mt-1"
          :params="{ id: tab.id }"
          :is-gtv="true"
        >
          <template #nav="{ data }">
            <dx-ads v-if="data?.banners?.length" class="px-2.2 mt-1" :list="data?.banners ?? []" />
          </template>
          <template #item="{ item }">
            <live-item :key="item.id" :item />
          </template>
        </dx-hoc-list>
        <dx-hoc-list
          v-else
          api="api/live/rec"
          fields="themes"
          class="mt-1"
          :params="{ id: tab.id }"
          :is-gtv="true"
        >
          <template #nav="{ data }">
            <dx-ads class="mb-1 px-1" :list="data?.banners ?? []" />
          </template>
          <template #item="{ item, index }">
            <div class="list-content px-2.2 mt-1.5">
              <dx-more-link class="mb-1.5" more-text="查看更多" @click.prevent="onClickCell(index)">
                <template #title>
                  <b class="text-white mr-1.5 text-normal">{{ item.name }}</b>
                  <!-- <span class="text-sm text-base6">各类主播，你喜欢哪一款</span> -->
                </template>
              </dx-more-link>
              <div class="dx-grid-2 px-0">
                <live-item v-for="(el, _index) in item.lives" :key="el.id + _index" :item="el" />
              </div>
            </div>
          </template>
        </dx-hoc-list>
      </template>
    </dx-tab-view>
  </div>
</template>

<style lang="less" scoped>
</style>
