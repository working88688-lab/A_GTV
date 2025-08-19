<script setup lang="ts">
const route = useRoute()
const { pageTitle } = useNavbarTitle()
const refresh = useRefresh()
const __ = useNuxtApp()

const sort = ref(1)
const list_ref = useTemplateRef('list')

function onPay() {
  list_ref.value?.refresh_data()
}

function on_sort(_d: number) {
  sort.value *= -1
  list_ref.value?.sort((a, b) => {
    return _d > 0 ? a.chapter - b.chapter : b.chapter - a.chapter
  })
}

const { key } = useKeepAlive({
  reset() {
    sort.value = 1
  },
  effect() {
    if (refresh.get('novel-detail')) {
      list_ref.value?.refresh_data()
    }
  },
})
</script>

<template>
  <div :key="key" class="container">
    <van-nav-bar :title="pageTitle" :border="false" left-arrow @click-left="$router.back">
      <template #right>
        <img
          v-show="sort === 1"
          class="!h-[14px] !w-[16px]"
          src="@assets/image-icons/asc.png"
          alt=""
          @click="on_sort(-1)"
        >
        <img
          v-show="sort === -1"
          class="!h-[14px] !w-[16px]"
          src="@assets/image-icons/dsc.png"
          alt=""
          @click="on_sort(1)"
        >
      </template>
    </van-nav-bar>

    <div class="scroll-container">
      <dx-hoc-list
        ref="list"
        class="dx-grid-1"
        api="api/novel/chaptersList"
        :params="{
          id: route.query.id,
        }"
      >
        <template #item="{ item }">
          <novel-chapter-item :key="item.id" :item="item" @pay="onPay" />
        </template>
      </dx-hoc-list>
    </div>
  </div>
</template>
