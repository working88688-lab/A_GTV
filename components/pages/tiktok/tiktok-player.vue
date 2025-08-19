<script setup lang="ts">
import type { CommentItem, VideoItem } from '@types'
import type { Swiper as SwiperClass } from 'swiper'

import { Pagination, Virtual } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import 'swiper/css'

import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/virtual'

const props = withDefaults(defineProps<{
  active?: boolean
  index?: number
  items?: VideoItem[]
  showHot?: boolean
}>(), {
  index: 0,
})

const emit = defineEmits<{
  load: []
}>()

type SwiperInstance = InstanceType<typeof SwiperClass>

// let swiperRef: SwiperInstance | null = null
const activeIndex = defineModel<number>('playIndex', {
  default: 0,
})
const route = useRoute()
// function setSwiperRef(swiper: SwiperInstance) {
//   swiperRef = swiper
// }

function onChange(swiper: SwiperInstance) {
  activeIndex.value = swiper.activeIndex
  preloadPoster(activeIndex.value)
}
const modules = [Pagination, Virtual]

function onReachEnd() {
  emit('load')
}

// 评论
const { value: showComment, open } = useBoolean()

const commentState = reactive<{ id: number | string, num: number }>({
  id: '',
  num: 0,
})
function openCommentDialog(item: VideoItem) {
  commentState.id = item.id
  commentState.num = item.count_comment
  open()
}

const { onBeforeComment, reply, commentValue } = useComment()

const listRef = useTemplateRef('list')
function refresh_comments(_params: any) {
  listRef.value?.refresh_data(_params)
}

const { cryptoImage } = useImageCrypto()
function preloadPoster(currentIndex: number) {
  const prevPoster = props.items?.[currentIndex - 1]?.thumb_cover
  const nextPoster = props.items?.[currentIndex + 1]?.thumb_cover
  // 优化，提前解密下一张图片
  if (prevPoster) {
    cryptoImage(prevPoster)
  }
  if (nextPoster) {
    cryptoImage(nextPoster)
  }
}
const key = ref()
onBeforeMount(() => {
  nextTick(() => {
    setTimeout(() => {
      key.value = Math.random()

      preloadPoster(0)
    }, 0)
  })
})
</script>

<template>
  <div class="container">
    <Swiper
      v-if="items?.length && key"
      direction="vertical"
      :add-slides-after="1"
      :add-slides-before="1"
      :modules="modules"
      :slides-per-view="1"
      auto-height
      :centered-slides="true"
      :space-between="0"
      virtual
      :allow-slide-prev="activeIndex !== 0"
      :initial-slide="props.index"
      class="mySwiper"
      no-swiping-class="xgplayer-controls"
      @slide-change="onChange"
      @reach-end="onReachEnd"
    >
      <SwiperSlide
        v-for="(item, index) in items"
        :key="item.id"
        :virtual-index="index"
      >
        <tiktok-detail
          :id="item.id"
          :data="item"
          :show-hot="props.showHot"
          :poster="item.thumb_cover"
          :active="props.active && (activeIndex === index)"
          @open-comment="openCommentDialog"
        />
      </SwiperSlide>
    </Swiper>

    <van-popup
      v-model:show="showComment"
      teleport="body"
      position="bottom"
      :style="{ width: '100%', height: '60%' }"
    >
      <div class="flex flex-col h-full">
        <h2 class="text-default p-1">
          精彩评论({{ commentState.num }})
        </h2>
        <div class="scroll-container px-1">
          <dx-hoc-list ref="list" api="api/mvComment/comment" :params="{ mv_id: commentState.id }">
            <template #item="{ item }">
              <comment-item
                :key="item.id"
                :item="item"
                user-key="member"
                avatar-key="thumb"
                item-key="mv_id"
                comment-key="commentId"
                api="comments/liking"
                @comment="onBeforeComment"
              >
                <template #right="{ comment }">
                  <dx-btn-like
                    :id="Number(route.query.id)"
                    :like="comment.is_like"
                    api="api/mvComment/like"
                    :likes="comment.like_num"
                    icon="good-job-o"
                    align="row"
                    active-icon="good-job"
                    :params="{
                      commentId: comment.id,
                    }"
                    :axios-config="{ successCode: 251 }"
                    :use-toast="false"
                  />
                </template>
              </comment-item>
            </template>
          </dx-hoc-list>
        </div>
        <dx-comment-input
          ref="commentRef"
          v-model="commentValue"
          v-model:reply="reply"
          user-key="member"
          api="api/mvComment/pushComment"
          :params="{ commentId: reply.id, mv_id: commentState.id }"
          content-key="comment"
          :axios-config="{ successCode: 251 }"
          @success="() => refresh_comments({ id: commentState.id })"
        />
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss" scoped>
.swiper {
  width: 100%;
  height: 100%;
  color: #fff;
  background-color: #000;
}

.container {
  background-color: #000;
}
</style>
