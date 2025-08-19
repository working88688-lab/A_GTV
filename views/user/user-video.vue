<script setup lang="ts">
import type { VideoItem } from '@types'

import dayjs from 'dayjs'



const route = useRoute()
const video_tabs = [
  {
    title: '全部',
    api: 'api/Produce/allWorks',
  },
  {
    title: '已发布',
    api: 'api/Produce/releaseWorks',
  },
  {
    title: '未通过',
    api: 'api/Produce/rejectWorks',
  },
  {
    title: '已下架',
    api: 'api/Produce/quitWorks',
  },
]

function filterList(items: VideoItem[]) {
  const parsedDate = dayjs(route.query.publish_at as string || '')
  return items.filter(item => dayjs(`${dayjs(item.refresh_at).year()}-${item.short_date}`).format('YYYY-M-D') === `${parsedDate.format('YYYY-M-D')}`)
}

const show = ref(false)
const showShare = ref(false)
const __ = useNuxtApp()

const listRef = useTemplateRef('list')

const editItem = ref<VideoItem>()
function onEdit(e: VideoItem) {
  show.value = true

  editItem.value = e
}
const deleteApi = __.$Api.createApi({
  url: 'api/Produce/delete',
  axiosConfig: {
    showSuccess: true,
  },
})

function onDelete() {
  show.value = false
  showLoadingToast({
    forbidClick: true,
  })
  deleteApi({
    id: editItem.value!.id,
  }).then(() => {
    refreshList()
  })
}
const upApi = __.$Api.createApi({
  url: 'api/Produce/upShelves',
  axiosConfig: {
    showSuccess: true,
  },
})

function onUp() {
  show.value = false
  showLoadingToast({
    forbidClick: true,
  })
  upApi({
    id: editItem.value!.id,
  }).then(() => {
    refreshList()
  })
}

const downApi = __.$Api.createApi({
  url: 'api/Produce/downShelves',
  axiosConfig: {
    showSuccess: true,
  },
})

function onDown() {
  show.value = false
  showLoadingToast({
    forbidClick: true,
  })
  downApi({
    id: editItem.value!.id,
  }).then(() => {
    refreshList()
  })
}

const setTopApi = __.$Api.createApi({
  url: 'api/creator/setTop',
  axiosConfig: {
    showSuccess: true,
    successCode: 251,
  },
})

function refreshList() {
  // @ts-ignore
  listRef.value?.[activeTab.value]?.refresh_data()
}

function onSetTop() {
  console.log(listRef.value)
  show.value = false
  showLoadingToast({
    forbidClick: true,
  })
  setTopApi({
    id: editItem.value!.id,
    status: editItem.value!.is_top ? 0 : 1,
  }).then(() => {
    refreshList()
  })
}

function onShare() {
  showShare.value = true
}


const { key, activeTab } = useKeepAlive({


})


</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" center>
      <van-tab v-for="tab in video_tabs" :key="tab.title" :title="tab.title">
        <dx-hoc-list ref="list" :api="tab.api">
          <template #list="{ items }">
            <div class="dx-grid-1">
              <div v-for="(item,) in filterList(items)" :key="item.id">
                <video-editor-item showTop show-right :item="item" @edit="onEdit" />
              </div>
            </div>

            <dx-empty v-if="filterList(items).length === 0 && items.length !== 0" description="" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>

    <van-action-sheet v-model:show="show" teleport="body" title="更多操作" :lock-scroll="false">
      <div class="px-2 pb-2 grid grid-cols-1 gap-2">
        <template v-if="editItem?.status !== 4">
          <div class="flex items-center" @click="onShare">
            <div class="size-3.5 rounded-full bg-blue-300 flex-col-center">
              <nuxt-icon name="share3" class="!text-base" />
            </div>
            <div class="ml-1">
              <div class="text-default">
                分享视频
              </div>
              <div class="text-base3 text-mini">
                新人进入后，你还将获得代理分红等 福利
              </div>
            </div>
          </div>
          <div class="flex items-center" @click="onSetTop">
            <div class="size-3.5 rounded-full bg-yellow-500 flex-col-center">
              <van-icon name="back-top" class="!text-base" />
            </div>
            <div class="ml-1">
              <div class="text-default">
                {{ editItem?.is_top ? '取消置顶' : '置顶视频' }}
              </div>
              <div class="text-base3 text-mini">
                最多可置顶三个视频，置顶后显示在前三名
              </div>
            </div>
          </div>
          <div v-if="editItem?.status === 3" class="flex items-center" @click="onDown">
            <div class="size-3.5 rounded-full bg-yellow-500 flex-col-center">
              <nuxt-icon name="down" class="!text-base" />
            </div>
            <div class="ml-1">
              <div class="text-default">
                下架视频
              </div>
              <div class="text-base3 text-mini">
                视频暂时隐藏，不予观看
              </div>
            </div>
          </div>

          <template v-else>
            <div class="flex items-center" @click="onUp">
              <div class="size-3.5 rounded-full bg-green-500 flex-col-center">
                <nuxt-icon name="up" class="!text-base" />
              </div>
              <div class="ml-1">
                <div class="text-default">
                  上架视频
                </div>
                <div class="text-base3 text-mini">
                  公开视频，允许观看
                </div>
              </div>
            </div>
            <!-- <dx-link :to="`/video/publish?type=${editItem?.mv_type === 1 ? 'small' : 'long'}&id=${editItem?.id}`"  class="flex items-center" @click="onUp">
              <div class="size-3.5 rounded-full bg-blue-300 flex-col-center">
                <van-icon name="edit" class="!text-base" />
              </div>
              <div class="ml-1">
                <div class="text-default">
                  编辑视频
                </div>
                <div class="text-base3 text-mini">
                  编辑后可再次上架
                </div>
              </div>
            </dx-link> -->
          </template>
         
        </template>
        <div class="flex items-center" @click="onDelete">
          <div class="size-3.5 rounded-full bg-primary flex-col-center">
            <van-icon name="delete-o" class="!text-base" />
          </div>
          <div class="ml-1">
            <div class="text-default">
              删除视频
            </div>
            <div class="text-base3 text-mini">
              点击将永久删除
            </div>
          </div>
        </div>
      </div>
    </van-action-sheet>

    <share-dialog v-model:show="showShare" :data="editItem" />
  </div>
</template>

<style scoped>

</style>
