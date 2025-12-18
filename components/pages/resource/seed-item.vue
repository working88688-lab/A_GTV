<script setup lang="ts">
import type { Picture } from '~/types'

const props = defineProps<{
  item: Picture
}>()

const isImage = computed(() => props.item.medias.filter(item => item.type === 1).length > 0)

const image = computed(() => {
  const list = props.item.medias.filter(item => item.type === 1)
  return list[0]
})

const video = computed(() => {
  const list = props.item.medias.filter(item => item.type === 2)
  return list[0]
})
</script>

<template>
  <dx-link :to="`/post/seed?id=${item.id}&title=${item.title}`">
    <div class="relative rounded-[4px] overflow-hidden">
      <dx-image v-if="isImage" class="aspect-h-5 aspect-w-4" :src="image.media_url_full"/>
      <xg-player v-else :src="video.media_url_full" :autoplay="false" :poster="video.cover"
           :video-info="{
            video_id: video?.id,
            video_type_id: '',
            video_type_name: '',
            video_tag_key: '',
            video_title: video?.title ?? '',
            video_tag_name: video?.tags_list ? video?.tags_list.join(',') : '',
            duration: video?.duration
          }"
      />

      <div class="absolute left-0.5 top-0.5 text-tiny">
        <span class="type-tag">{{ isImage ? '图片' : '视频' }}</span>
      </div>
      <dx-pay-type
        :coins="item.coins"
        class="absolute top-0.5 right-0.5"
      />
    </div>
    <div class="my-0.5 line-clamp-2">
      {{ item.title }}
    </div>
  </dx-link>
</template>

<style scoped>
.type-tag {
  border-radius: 10px;
  padding: 3.5px;
  background-color: rgba(0, 0, 0, 0.5);
}
</style>
