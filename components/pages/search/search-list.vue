<!--
    desc: 搜索历史
    date: 2024.03.28
-->
<script setup lang="ts">
// import ranking1 from '~/assets/image/discover/ranking_1.png'
// import ranking2 from '~/assets/image/discover/ranking_2.png'
// import ranking3 from '~/assets/image/discover/ranking_3.png'
const props = defineProps<{
  list?: string[]
}>()

const emit = defineEmits<{
  clear: []
  search: [e: string]
}>()
const __ = useNuxtApp()
const state = reactive<any>({
  hotSearch: [],
  recommend: [],
  rankingList: [],
})
function onTip() {
  __.$Alert({
    message: '请下载安卓APP使用上传和认证功能！',
  })
}

function onClearHistory() {
  if (props.list?.length) {
    __.$Alert({
      message: '确定删除搜索历史？',
      showCancelButton: true,
      theme: 'default',
    })
      .then(() => {
        emit('clear')
      })
      .catch(() => {})
  }
}

function onSearch(val: string) {
  emit('search', val)
}

const hotWord = __.$Api.createApi({
  url: 'api/MvSearch/hotWord',
})

const singleStyle = __.$Api.createApi({
  url: 'api/MvSearch/singleStyle',
})
async function getData() {
  const [hots, tags] = await Promise.all([hotWord({}), singleStyle({})])
  state.hotSearch = [...hots.data]
  state.recommend = [...tags.data]
}

onBeforeMount(() => {
  getData()
})
</script>

<template>
  <dx-list>
    <div class="px-1">
      <div class="flex flex-wrap mt-1">
        <div
          v-for="item in state.hotSearch"
          :key="item"
          class="search-item1"
          @click="onSearch(item)"
        >
          {{ item }}
        </div>
      </div>
      <div class="my-1.5">
        <div class="flex items-center mb-1.5">
          <div class="text-xl">
            搜索历史
          </div>
          <div class="ml-auto" @click="onClearHistory">
            <van-icon name="delete-o" size="0.6rem" />
          </div>
        </div>
        <div class="flex flex-wrap">
          <div
            v-for="item in props.list"
            :key="item"
            class="search-item1"
            @click="onSearch(item)"
          >
            {{ item }}
          </div>
        </div>

        <dx-empty v-if="!props.list?.length" description="您还没有搜索过哟～" />
      </div>
      <!-- <div class="search-banner">
        <img src="~/assets/images/search/searchBanner.png" alt="" @click.stop.prevent="onTip">
      </div> -->
      <div>
        <div class="flex items-center text-xl mb-1.5">
          精选口味
          <van-icon name="arrow" class="icon_right" />
        </div>
        <div class="grid grid-cols-4 gap-1">
          <div
            v-for="(item, index) in state.recommend"
            :key="index"
            v-link="`/tag?_type=tag&id=${item.id}&title=${item.name}`"
            class="search-item2"
          >
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
  </dx-list>
</template>

<style lang="postcss" scoped>
.search-item1 {
  background-color: var(--dx-base1-color);
  font-size: 0.34667rem;
  padding: 0.17rem 0.4rem;
  margin-bottom: 0.16rem;
  margin-right: 0.16rem;
  border-radius: 0.10667rem;
}
.search-item2 {
  background-color: var(--dx-base1-color);
  font-size: 0.34667rem;
  padding: 0.21333rem 0;
  display: flex;
  justify-content: center;
  border-radius: 0.10667rem;
}
</style>
