<script setup lang="ts">
import type { Picture, PictureItem } from '~/types'

const PAGE_RESOURCE = 'picture'

const __ = useNuxtApp()
const route = useRoute()

const { value: is_hide, toggle } = useBoolean()
const { value: show_comments, open: open_comments, close: close_comments } = useBoolean()
const { value: show_gallery, open: open_gallery, close: close_gallery } = useBoolean()

const { data, execute } = useMyFetch<Picture>({
  api: 'api/picture/detail',
  success() {
    const { title, is_type, thumb, id, works_num, view_count } = data.value
    useDb('images', {
      title,
      is_type,
      thumb,
      id,
      works_num,
      view_count,
    })
  },
})

const {
  listData: pic_list,
  loading,
  isEnd,
  reset,
  refresh,
  execute: fetch_pic_list,
  isEmpty,
} = useFetchList<PictureItem>({
  api: '/api/picture/picture_list',
  axiosConfig: {
    showError: false,
  },
})

function _fetch_pic_list() {
  const id = route.query.id
  return fetch_pic_list({ id })
}
const { onBeforeComment, reply, commentValue, refresh_comments } = useComment()

const mask_config = computed(() => {
  const { is_type: pay_type, is_pay, coins } = data.value || {}

  return get_permission({
    pay_type,
    resource_type: PAGE_RESOURCE,
    is_vip: __.$Store.user.u.vip,
    is_pay,
    coins,
  })
})

let active_swiper_index = 0
const { key } = useKeepAlive({
  reset() {
    reset()
    commentValue.value = ''
    active_swiper_index = 0
  },
  getKey: () => route.query.id,

  deactivated: () => {
    return key.value !== route.query.id
  },

  active: () => {
    const id = route.query.id
    execute({
      id,
    })
    refresh({
      id,
    })
  },
})

function onPay() {
  const id = route.query.id
  execute({
    id,
  })
  refresh({
    id,
  })
}

function on_download(url: string, index: number) {
  if (data.value.is_pay === 1 || index <= 1) {
    return onWinOpen(__.$GlobalObject._CACHE_IMAGES_MAPS?.[url]?.url)
  }

  onBuy()
}

// function on_zoom_change(mode: number) {
//   pic_list.value = pic_list.value.map((item, index) => {
//     if (index === active_swiper_index) {
//       const _scale = (item._scale || 1) + mode
//       return {
//         ...item,
//         _scale: Math.min(Math.max(0.4, _scale), 1),
//       }
//     }

//     return item
//   })
// }

function on_swipe_change(_index: number) {
  active_swiper_index = _index
}

function onBuy() {
  __.$Emitter.emit('pay', {
    api: 'api/picture/buy',
    params: {
      id: route.query.id,
    },
    onPay,
    coins: data.value?.coins,
    type: 'picture',
    vip_type: 'pic',
    title: '购买图集',
    _type: data.value.is_type,
  })
}

useDeactivated(() => {
  close_gallery()
  close_comments()
})
</script>

<template>
  <div :key="key" class="container" :class="{ 'is-hide': is_hide }">
    <van-nav-bar
      class="my-nav"
      :title="data.title"
      fixed
      :border="false"
      left-arrow
      @click-left="__.$Back"
    >
      <template #right>
        <dx-link to="/share/index">
          <nuxt-icon name="share2" class="text-4xl" />
        </dx-link>
      </template>
    </van-nav-bar>
    <dx-list
      :show-end="false"
      center
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pullup="_fetch_pic_list"
      @click="toggle"
    >
      <template v-if="data.is_pay">
        <dx-image
          v-for="(item,) in pic_list"
          class="custom-image"
          loading-height="8rem"
          :src="item.img_url"
        />
      </template>
      <template v-else>
        <dx-lock-mask
          v-for="(item, index) in pic_list"
          v-bind="{ ...mask_config, showMask: index > 1 }"
          @click.stop="onBuy"
        >
          <dx-image class="custom-image" :src="item.img_url" />
        </dx-lock-mask>
      </template>
    </dx-list>
    <div class="pic-detail-footer">
      <div class="mb-1 flex items-center justify-around gap-1">
        <div class=" flex-center rounded-lg bg-[#181a25] px-1 py-1">
          <dx-btn-like
            :id="data.id"
            :use-toast="false"
            class="!items-baseline"
            align="row"
            :like="data.is_like === 1"
            api="api/picture/like"
            icon="like-o"
            active-icon="like"
          >
            <span class="text-[#f1f1f1]">点赞</span>
          </dx-btn-like>
        </div>
        <div class=" flex-center rounded-lg bg-[#181a25] px-1 py-1">
          <dx-btn-like
            :id="data.id"
            :use-toast="false"
            class="!items-baseline"
            align="row"
            api="api/picture/favorite"
            icon="star-o"
            :like="data.is_favorite === 1"
            active-icon="star"
            active-color="var(--dx-yellow-color)"
          >
            <span class="text-[#f1f1f1]">收藏</span>
          </dx-btn-like>
        </div>
        <div
          class="flex-center rounded-lg bg-[#181a25] px-1 py-1 text-sm text-[#f1f1f1]"
          @click="open_comments"
        >
          <van-icon class="mr-[4px]" name="comment-o" size="0.4rem" />
          评论
        </div>
        <div
          class=" flex-center rounded-lg bg-[#181a25] px-1 py-1 text-sm text-[#f1f1f1]"
          @click="open_gallery"
        >
          画廊模式
        </div>
      </div>
      <div class="pic-detail-content dx-opacity-bg overflow-hidden rounded px-2 py-1 text-mini">
        <div class="flex items-center justify-between">
          <dx-avatar-info :item="data.user" :is-link="false" :avatar-props="{ size: 0.8, creator: false }">
            <template #nickname="{ nickname }">
              <span class="text-mini">{{ nickname }}</span>
            </template>
          </dx-avatar-info>
          <span>共{{ data.works_num }}张</span>
          <span>{{ data.refresh_at }}</span>
          <span>{{ $Utils.formatNumber(data.view_count) }}观看</span>
        </div>
        <div v-if="data.tags" class="van-hairline--top mt-1 flex flex-wrap pt-1">
          <dx-tag
            v-for="item in data.tags?.split(',').filter(i => i)"
            :to="`/tag?_type=picture&tag=${item}&title=${item}`"
            :text="item"
            symbol="#"
          />
        </div>
      </div>
    </div>

    <!-- 评论 -->
    <van-popup
      v-model:show="show_comments"
      close-on-click-overlay
      position="bottom"
      :style="{ height: '80%', width: '100%' }"
      :lock-scroll="false"
      close-on-popstate
    >
      <div class="container text-base13">
        <div class="py-1 text-center text-default">
          精彩评论（{{ $Utils.formatNumber(data.comment_num) }}）
        </div>

        <div v-if="key" class="scroll-container">
          <dx-hoc-list
            ref="listRef"
            class="px-1"
            :params="{ id: route.query.id }"
            api="api/picture/comment_list"
          >
            <template #item="{ item }">
              <comment-item
                :id="data?.id"
                :key="item.id"
                :item="item"
                @comment="onBeforeComment"
              />
            </template>
          </dx-hoc-list>
        </div>
        <dx-comment-input
          ref="commentRef"
          v-model="commentValue"
          v-model:reply="reply"
          api="api/picture/comment"
          :params="{ comment_id: reply.id, picture_id: route.query.id }"
          @success="refresh_comments"
        />
      </div>
    </van-popup>
    <!-- 画廊 -->
    <van-popup
      v-model:show="show_gallery"
      close-on-click-overlay
      position="right"
      :style="{ height: '100%', width: '100% !important' }"
      :lock-scroll="false"
      close-on-popstate
    >
      <div class="container relative">
        <div class="absolute left-1 top-1 z-10 text-white" @click="close_gallery">
          <van-icon name="arrow-left" size="0.6rem" />
        </div>
        <!-- <div class="absolute right-1 top-1 z-10 text-white">
          <div class="mb-2 mt-1 h-2.5 w-2.5" @click="on_zoom_change(-0.15)">
            <img src="@assets/image-icons/zoom-out.png" alt="">
          </div>
          <div class="h-2.5 w-2.5" @click="on_zoom_change(0.15)">
            <img src="@assets/image-icons/zoom-in.png" alt="">
          </div>
        </div> -->

        <van-swipe
          class="h-full"
          :autoplay="0"
          lazy-render
          @touchmove.prevent
          @change="on_swipe_change"
        >
          <van-swipe-item v-for="(item, index) in pic_list" :key="item.id">
            <template v-if="data.is_pay === 1">
              <div
                class="gallery-item h-full w-full"
                :style="{
                  transform: `scale(${item._scale || 1})`,
                }"
              >
                <dx-image :src="item.img_url" fit="contain" />
              </div>
            </template>
            <template v-else>
              <dx-lock-mask v-bind="{ ...mask_config, showMask: index > 1 }" @click.stop="onBuy">
                <dx-image class="custom-image" :src="item.img_url" />
              </dx-lock-mask>
            </template>
          </van-swipe-item>

          <template #indicator="{ active, total }">
            <div class="custom-indicator text-base text-white">
              <div class="dx-grid-2">
                <div class="dx-opacity-bg rounded-sm px-2 py-0.5 text-center">
                  {{ active + 1 }}/{{ total }}
                </div>
                <div
                  class="dx-opacity-bg flex items-center rounded-sm px-2 py-0.5"
                  @click="on_download(pic_list[active].img_url, active)"
                >
                  <div class="mr-[2px] h-[15px] w-[14px]">
                    <img src="@assets/image-icons/download.png" alt="">
                  </div>
                  下载
                </div>
              </div>
            </div>
          </template>
        </van-swipe>
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss" scoped>
.container {
  --van-nav-bar-background: rgba(0, 0, 0, 0.6);

  &.is-hide {
    .pic-detail-footer {
      transform: translateY(120%);
    }

    .my-nav {
      transform: translateY(-120%);
    }
  }
}
.custom-indicator {
  position: absolute;
  left: 50%;
  bottom: 40px;
  transform: translateX(-50%);
}
.my-nav {
  transition: transform 0.3s;
}
.pic-detail-footer {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  transition: transform 0.3s;
}

.pic-detail-content {
  --van-border-color: #535254;
}

.gallery-item {
  transition: all 0.3s;
}
</style>
