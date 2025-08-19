<script setup lang="ts">
const __ = useNuxtApp()

const { data: listData, loading } = useMyFetch<any>({
  api: 'api/system/notice',
  immediate: true,
})

const _lists = computed(() => {
  return listData.value?.map?.((item: any) => {
    return {
      ...item,
      content: item.content
        .replaceAll('\n', '<br />')
        .replaceAll('【', '<div class="dialog-item-title" >【')
        .replaceAll('】', '】</div>')
        .replaceAll(/(https?:\/\/\S+)/gi, ($1) => {
          return `<a href="${$1}" class="dialog-item-link" target="__blank">${$1}</a>`
        })
        .replaceAll(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g, ($1) => {
          return `<strong class="dialog-item-strong" ">${$1}</strong>`
        })
        .replaceAll(/@(\w+)/g, ($1, $2) => {
          return `<a href="https://t.me/${$2}" class="dialog-item-link" target="__blank">${$1}</a>`
        }),
    }
  })
})
function onTip() {
  __.$Utils.onWinOpen(__.$Store.user.u.invited_url)
}
</script>

<template>
  <div class="container">
    <van-nav-bar
      title="公告"
      :border="false"
      left-arrow
      @click-right="onTip"
      @click-left="__.$Back"
    >
      <template #right>
        <span class="font-bold text-primary">进入官网</span>
      </template>
    </van-nav-bar>
    <div class="scroll-container">
      <dx-list :loading="loading">
        <div v-for="(item, index) in _lists" :key="index" class="mb-2 flex px-2">
          <div class="mr-1 !size-5 flex-shrink-0 rounded-full bg-base1">
            <img class="!size-5 rounded-full !object-contain" src="~/assets/images/logoBg.png" alt="">
          </div>
          <div class="rounded-sm bg-[#404040] p-1">
            <div v-html="item.content" />
          </div>
        </div>
      </dx-list>
    </div>
  </div>
</template>

<style lang="postcss">
.dialog-item-link {
  color: var(--dx-primary-color);
}
</style>
