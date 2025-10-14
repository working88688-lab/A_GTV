<script setup lang="ts">

const props = withDefaults(
  defineProps<{
    data?: Record<string, any>
    dataKey?:string
    noticeKey?: string
  }>(),
  {
    dataKey: 'topics',
    noticeKey: 'notice'
  },
)
</script>

<template>
  <div>
    <dx-notice-bar v-if="data && data[noticeKey]" :text="data[noticeKey]" />
    <template v-if="data && data[dataKey] && data[dataKey].length">
      <div class="grid grid-cols-3 gap-1 mt-1">
        <dx-link
          v-for="item in data[dataKey]"
          class="cover-item relative bg-base1 text-center text-base w-[109px] h-[75px]"
          :to="`/post/topic?${format_url_params({
            id: item.id.toString(),
            title: item.name,
          })}`"
        >
          <dx-image class="rounded-sm" no-bg :src="item?.bg_thumb_full" />
          <div
            class="translate-50 absolute left-1/2 top-1/2 z-10 w-full whitespace-nowrap text-center text-sm text-white"
          >
            <div class="w-full text-normal truncate px-1">
              {{ item.name }}
            </div>
            <div class="text-sm text-base3">
              {{ $Utils.formatNumber(item.post_num || 0) }}个帖子
            </div>
          </div>
        </dx-link>
      </div>
    </template>
  </div>
</template>

<style scoped>

</style>
