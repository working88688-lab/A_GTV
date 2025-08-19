<script setup lang="ts">
import type { HotConf, VideoItem } from '@types'

const props = defineProps<{
  active: boolean
  id: number | string
  poster: string
  cacheData?: VideoItem
  data: VideoItem
  showHot?: boolean
}>()

const emit = defineEmits<{
  openComment: [e: VideoItem]
}>()

const __ = useNuxtApp()
const showPreviewTip = ref(false)
let has_fetched = false
const { data: item, execute } = useMyFetch<{
  detail: VideoItem
  hot_conf: HotConf
}>({
  api: 'api/MvDetail/detail',
  params: {
    id: props.id,
  },
  success() {
    useDb('tiktoks', toRaw(item.value.detail))
  },
})

function openCommentDialog(e: VideoItem) {
  emit('openComment', e)
}

function updateLike(cacheData: any) {
  if (cacheData.type === 'follow') {
    if (item.value.detail.member.uuid === cacheData.data.uuid) {
      item.value.detail.member.is_attention = cacheData.data.is_attention
    }
  }
}

watchEffect(() => {
  if (props.active) {
    if (!has_fetched) {
      has_fetched = true
      execute()
      __.$Emitter.on('cache', updateLike)
    }
  }
  else {
    __.$Emitter.off('cache', updateLike)
  }
})

onBeforeUnmount(() => {
  __.$Emitter.off('cache', updateLike)
})
const play_url = computed(() => {
  const { is_club, is_pay, isfree, preview_video } = item.value?.detail ?? { }
  if (is_club || is_pay || (isfree && __.$Store.user.u.vip_level)) {
    return item.value?.detail.source_240
  }
  return preview_video
})

const tags_list = computed(() => {
  return props.data.tags?.filter(_item => _item) ?? []
})

function beforePay() {
  __.$Emitter.emit('pay', {
    api: 'api/user/watchingMvByCoins',
    params: {
      mv_id: item.value.detail.id,
    },
    onPay,
    coins: item.value.detail.coins,
    type: 'mv',
    title: '购买视频',
    _type: item.value.detail.coins ? 2 : 1,
    successHandler: res => res.data.code === 0,
  })
}

async function onPay() {
  try {
    execute({
      id: props.id,
    }).then(() => {
      showPreviewTip.value = false
    })
  }
  catch (error) {
  }
}
const playerRef = useTemplateRef('playerRef')
function onVideoEnd() {
  const { preview_tip } = item.value.detail
  if (preview_tip) {
    showPreviewTip.value = true
    playerRef.value?.updateSeekingAction('auto')
    onSeeking('auto')
  }
}

const seekingHandler = inject<(e: 'seeking' | 'auto') => void>('seekingHandler', (_e) => {})
function onSeeking(e: 'seeking' | 'auto') {
  seekingHandler?.(e)
}

function getNavSearch(conf: HotConf) {
  const { type, title } = conf
  const route = TIKTOK_HOT_NAV[type]
  return `${route}&keyword=${title}`
}
</script>

<template>
  <xg-tk-player
    ref="playerRef"
    :class="{
      'preview-end': showPreviewTip,
    }"
    :active="props.active"
    :disabled="showPreviewTip"
    :src="play_url"
    :loop="!!!item.detail?.preview_tip"
    :poster="props.poster"
    @end="onVideoEnd"
    @seeking-action="onSeeking"
  >
    <template #default="{ seeking }">
      <transition name="van-fade">
        <div v-show="!seeking" class="pointer-events-none">
          <div class="absolute left-0 right-0 z-20 bottom-[4px] pointer-events-none">
            <div class="flex relative layer-container">
              <div class="w-[206px] items-end absolute bottom-0 left-1 pointer-events-none">
                <ul v-if="tags_list.length" class="text-sm tag-list truncate pointer-events-auto">
                  <dx-link v-for="tag in tags_list.slice(0, 3)" :to="`/tag?&_type=video&title=${tag}&has_sort=1&name=${tag}`" class="tag-item text-white">
                    #{{ tag }}
                  </dx-link>
                </ul>
                <div v-show="data.member?.nickname" class="flex items-center text-xl">
                  @{{ data.member?.nickname }}
                  <img
                    v-if="data.member?.auth_status"
                    class="w-[18px] h-[18px] ml-0.5"
                    src="~/assets/image-icons/creator.png"
                    alt=""
                  >
                </div>
                <h2 class="truncate text-normal mb-1">
                  {{ data.title }}
                </h2>
                <div v-if="!item.detail?.is_pay && item.detail?.preview_tip" class="preview-tip truncate mb-1 flex items-center pointer-events-auto" @click="beforePay">
                  <img class="size-2 mr-0.5" src="~/assets/image-icons/play-b.png" alt="icon">
                  {{ item.detail?.preview_tip }} {{ item.detail?.duration_str }}
                </div>
              </div>
              <div class="ml-auto pr-1 mb-1 pointer-events-none">
                <div class="grid grid-cols-1 gap-2 text-mini">
                  <dx-avatar
                    class="mb-1 pointer-events-auto"
                    :item="item.detail?.member"
                    :size="1.1"
                    :creator="false"
                  >
                    <dx-btn-like
                      :id="item.detail?.member?.uuid "
                      id-key="follow_uuid"
                      :use-toast="false"
                      :like="item.detail?.member?.is_follow"
                      :show-count="false"
                      class="absolute left-1/2 -translate-x-1/2 -bottom-1"
                      api="api/user/following"
                    >
                      <template #icon="{ isLike }">
                        <img
                          v-show="!isLike"
                          class="w-[20px] h-[20px]"
                          src="~/assets/image-icons/follow.png"
                          alt="follow"
                        >
                      </template>
                    </dx-btn-like>
                  </dx-avatar>

                  <dx-btn-like
                    :id="item.detail?.id"
                    class="action-icon pointer-events-auto"
                    :like="item.detail?.is_like"
                    :likes="item.detail?.count_like"
                    api="api/mvDetail/toggleLike"
                    :use-toast="false"
                    size="0.8rem"
                    icon="like"
                    active-icon="like"
                    active-color="#ff416a"
                    :axios-config="{ successCode: 251 }"
                  >
                    <template #default="{ likes }">
                      {{ $Utils.formatNumber(likes, 'en') }}
                    </template>
                  </dx-btn-like>

                  <div class="flex-col-center pointer-events-auto" @click="openCommentDialog(item.detail)">
                    <van-icon name="chat" size="0.8rem" />
                    <div>{{ $Utils.formatNumber(item.detail?.count_comment) }}</div>
                  </div>

                  <dx-link to="/share/index" class="flex-col-center pointer-events-auto">
                    <van-icon name="share" size="0.8rem" />
                    分享
                  </dx-link>
                </div>
              </div>
            </div>
            <!--  :style="{color:`#${item.hot_conf.font_color}`}"  -->
            <dx-link
              v-if="showHot && item.hot_conf"
              :style="{ color: `#${item.hot_conf.font_color}` }"
              :to="getNavSearch(item.hot_conf)"
              class="block w-full !touch-none callout-none pointer-events-auto layer-container"
            >
              <div class="dx-mask flex items-center py-0.5 px-1">
                <dx-image v-if="item.hot_conf?.icon" class="!size-2.5 !mr-[4px]" :src="item.hot_conf?.icon" />
                <span class="relative z-10 flex-1 truncate">{{ item.hot_conf?.title }}</span>
                <van-icon class="ml-auto text-xl" name="arrow" />
              </div>
            </dx-link>
          </div>
        </div>
      </transition>

      <div v-if="showPreviewTip" class="absolute  w-full h-full left-0 top-0 flex-center backdrop-blur-md" />
      <video-placeholder
        v-if="showPreviewTip"
        :coins="item.detail?.coins"
        class="z-30"
        @confirm="beforePay"
      />
    </template>
  </xg-tk-player>
</template>

<style lang="postcss" scoped>
.tag-list {
  display: flex;
  .tag-item {
    background-color: rgba(0, 0, 0, 0.1);
    margin: 0 4px 4px;
    padding: 2px 6px;
    border-radius: 4px;
    color: white;
    &:first-child {
      margin-left: 0;
    }
  }
}
.preview-tip {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 6px;
  background-color: var(--dx-primary-color);
  width: fit-content;
}
</style>
