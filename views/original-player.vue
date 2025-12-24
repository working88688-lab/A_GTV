<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-10-28 21:07:45
 * @Description: 原创视频播放
-->
<script setup lang="ts">
import type { CommentItem, OriginalData } from '@types'

const __ = useNuxtApp()
const route = useRoute()
const id = ref(route.query.id as unknown as string)
const commentInputValue = ref('')

// const { to_recharge } = useReachage()
const { value: buyLayer, open: showBuyLayer } = useBoolean()
const { value: shareLayer, open: showShare, close: closeShare } = useBoolean()
const { value: videoReport, open: showReport, close: closeReport } = useBoolean()
let isActive = true

const previewEnd = ref(false)
const paying = ref(false)
const selected = ref(Number(route.query.sort || 1))
// 举报类型
const reportTypeList = ref<string[]>([])

const mvType = ref((route.query.type as unknown as '2' | '3') || '2')
const API_MAP = {
  detail: {
    2: 'api/original/detail',
    3: 'api/cartoon/detail',
  },
  comments: {
    2: 'api/original/comment_list',
    3: 'api/cartoon/comment_list',
  },
  buy: {
    2: 'api/original/buy',
    3: 'api/cartoon/buy',
  },
  like: {
    2: 'api/original/like',
    3: 'api/cartoon/like',
  },
  like_comment: {
    2: 'api/original/like_comment',
    3: 'api/cartoon/like_comment',
  },
}

const {
  data,
  loading,
  execute: fetchVideo,
  result,
} = useMyFetch<OriginalData>({
  api: API_MAP.detail[mvType.value],
  success() {
    useDb(mvType.value === '2' ? 'original' : 'cartoon', toRaw(data.value.detail))
  },
})

const {
  listData,
  execute: get_comments,
  loading: loading_comments,
  isEnd,
  isEmpty,
  refresh,
  reset,
} = useFetchList<CommentItem>({
  api: API_MAP.comments[mvType.value],
  startRefreshEmptyData: true,
})

const play_url = computed(() => {
  return (result.value?.isVV && data.value?.detail?.coins === 0) || data.value?.detail?.is_pay === 1
    ? data.value?.detail?.source
    : data.value?.detail?.preview_video
})

const preview_tip = computed(() => {
  if (data.value?.detail?.is_pay === 1) {
    return ''
  }

  if (data.value?.detail?.coins === 0) {
    return result.value?.isVV ? '' : '购买VIP观看完整版'
  }

  return `${data.value?.detail?.coins}金币购买完整版`
})

const is_player_active = computed(() => {
  return !!id.value
})

const submitRef = ref()
function onReply(item: CommentItem) {
  submitRef.value?.onReply(item)
}

function beforePay() {
  if (data.value.detail?.coins) {
    showBuyLayer()
  }
  else {
    showShare()
  }
}

function onVideoEnd() {
  if (preview_tip.value) {
    previewEnd.value = true
  }
}

// 评论
function _getComments() {
  return get_comments({
    id: id.value,
  })
}
function refreshComments() {
  return refresh({
    id: id.value,
  })
}

async function onPay() {
  try {
    paying.value = true
    const _api = __.$Api.createApi({
      url: API_MAP.buy[mvType.value],
    })
    const res = await _api({ id: data.value.detail.video_id })
    if (res.status === 1) {
      const { data: _data, ...rest } = res
      data.value.detail = {
        ..._data,
      }
      data.value.detail.is_pay = 1
      // @ts-ignore
      result.value = {
        ...rest,
      }
      previewEnd.value = false

      return __.$Toast('购买成功')
    }
    // to_recharge(res, 0, '余额')
  }
  catch (error) {
    console.log('error: ', error)
  }
  finally {
    paying.value = false
  }
}
function onLoadComment(_item: any) {
  listData.value = listData.value.map((item) => {
    if (item.id === _item.id) {
      return {
        ...item,
        comments: _item.items,
      }
    }

    return item
  })
}
function onComment() {
  if (!commentInputValue.value) {
    return __.$Toast('请输入内容')
  }
  __.$Api.original.comment({
    mv_id: id.value,
    c_id: '',
    comment: commentInputValue.value,
  })
    .then(() => {
      refreshComments()
    })
    .finally(() => {
      commentInputValue.value = ''
    })
}
function init_fetch() {
  fetchVideo({
    id: id.value,
    selected: selected.value,
  })
  // 评论
  refreshComments()
  getReportType()
}

function onBack() {
  id.value = ''
  reset()
  // @ts-ignore
  data.value = {}
  isActive = false
  previewEnd.value = false
}

// 获取投诉类型
function getReportType() {
  __.$Api.video.getReportType().then((res) => {
    reportTypeList.value = res.data
  })
}
// 投诉
function addReport(content: string) {
  __.$Api.video.videoReportPush({
    content,
    mv_id: id.value,
  }).then(() => {
    __.$Toast('举报信息已提交～')
  })
}

const playerRef = ref()

function onShare() {
  __.$Tracker.trackVideoEvent({
    event: 'video_event',
    video_id: data.value.detail?.id,
    video_title: data.value.detail?.title,
    video_tag_name: data.value.detail?.tags_list ? data.value.detail?.tags_list.join(',') : '',
    video_behavior_key: 'video_share',
    video_behavior_name: '分享',
    ...(playerRef.value?.getReportInfo() ?? {})
  })
}

onActivated(() => {
  isActive = true
  if (id.value || (id.value && id.value !== route.query.id)) {
    onBack()
    id.value = route.query.id as unknown as string
    init_fetch()
  }
})

onMounted(() => {
  init_fetch()
})
onDeactivated(() => {
  isActive = false
})

// useActivatiedEventListener(window, 'popstate', onBack)

onBeforeRouteUpdate(async (to) => {
  previewEnd.value = false
  await nextTick()
  id.value = to.query.id as string
  selected.value = Number(to.query.sort || 1)
  init_fetch()
})
const { onBeforeComment, reply, commentValue } = useComment()
</script>

<template>
  <div :key="id" class="container relative">
    <div class="video-box">
      <dx-loading v-if="loading" />
      <video-placeholder v-else-if="previewEnd" :coins="data.detail?.coins" @confirm="beforePay" />
      <template v-else-if="data.detail">
        <xg-player
          ref="playerRef"
          :active="is_player_active"
          :src="play_url"
          :poster="data.detail?.cover_full"
          :preview-config="{
            mode: +!!preview_tip,
          }"
          :video-info="{
            video_id: data.detail?.id,
            video_title: data.detail?.title,
            video_type_id: data.detail?.video_type_id || '',
            video_type_name: data.detail?.video_type_name || '',
            video_tag_key: data.detail?.video_tag_key || '',
            video_tag_name: data.detail?.tags_list ? data.detail?.tags_list.join(',') : '',
            duration: data.detail?.duration
          }"
          @end="onVideoEnd"
        />
      </template>
      <div v-else class="translate-50 absolute left-1/2 top-1/2 text-xl font-semibold text-white">
        资源不存在
      </div>

      <div v-show="data.detail && preview_tip" class="preview-tip" @click="beforePay">
        <div>{{ preview_tip }}</div>
      </div>
      <div class="btn-back !p-0 !top-1.5 !left-1.5" @click="$router.back">
        <van-icon
          name="arrow-left"
          size="0.6rem"
          class="text-4xl text-white"
        />
      </div>
    </div>

    <div class="scroll-container relative">
      <dx-tabs
        shrink
        theme="line"
        title-active-color="var(--dx-base3-color)"
        title-inactive-color="var(--dx-base8-color)"
        class="pt-1"
        gap="0"
      >
        <van-tab title="简介">
          <div class="thin-line" />
          <dx-list>
            <div class="dx-list !px-2.2">
              <div class="info-top">
                <div class="info-title flex items-center">
                  <p class="line-clamp-2 flex-1">
                    {{ data.detail?.title }}
                  </p>
                </div>
                <div class="play-info flex items-center justify-between">
                  <span class="text-base3">
                    播放次数:{{ $Utils.formatNumber(data.detail?.play_count) }}
                  </span>
                  <div class="btn-list flex-center text-base3">
                    <dx-link to="/share/index" @click="onShare" class="info-btn-item flex-center gap-0.5 mr-2.1 !bg-transparent">
                      <nuxt-icon class="text-3xl" name="share5" :filled="true" />
                      分享
                    </dx-link>
                    <dx-btn-like
                      :id="data.detail?.id"
                      :key="data.detail?.id"
                      class="action-icon"
                      align="row"
                      :like="data.detail?.is_like === 1"
                      :likes="data.detail?.like_count"
                      :api="API_MAP.like[mvType]"
                      :use-toast="false"
                      size="0.6rem"
                      icon="heart-line"
                      active-icon="heart"
                      active-color="#ff416a"
                    />
                  </div>
                </div>
                <div class="info-tagList">
                  <dx-tag
                    v-for="(item, index) in data.detail?.tags"
                    :key="index"
                    symbol=""
                    :to="`/tag?_type=discover&title=${item}&has_sort=1&tag=${item}`"
                    :text="item"
                  />
                </div>
              </div>

              <template v-if="data.detail?.videos?.length > 0">
                <van-cell
                  class="heji-link"
                  :border="false"
                  is-link
                >
                  <template #title>
                    <h6>剧集列表</h6>
                  </template>
                </van-cell>
                <dx-x-list>
                  <div class="collect-list">
                    <!-- TODO 添加 -->
                    <collect-item
                      v-for="item in data.detail?.videos"
                      :id="id"
                      :key="item.id"
                      :item="item"
                    />
                  </div>
                </dx-x-list>
              </template>

              <!-- TODO user -->
              <div v-if="data.detail?.user?.uuid" class="flex items-center justify-between">
                <dx-avatar-info :key="data.detail?.user?.uuid" :item="data.detail?.user" />
                <dx-btn-follow
                  class="ml-1.5"
                  :attention="data.detail?.user.is_attention"
                  :uid="data.detail?.user.uid"
                  symbol="+"
                >
                  <template #default="{ text, follow }">
                    <dx-button
                      class="flex !h-[28px] items-center !text-tiny"
                      :class="{
                        'text-base11': follow,
                      }"
                    >
                      {{ text }}
                    </dx-button>
                  </template>
                </dx-btn-follow>
              </div>

              <dx-ads class="mt-1.5" :list="data?.ads ?? []" padding-x="px-0"  />

              <div v-if="data.recommend?.length" class="info-recommend">
                <p class="info-recommend-title">
                  为你推荐
                </p>
                <div class="grid grid-cols-2 gap-1">
                  <video-card-h
                    v-for="(item, index) in data.recommend"
                    :key="index"
                    :index="index"
                    lines
                    replace
                    :show-type="false"
                    :mv-type="Number(mvType || 1)"
                    :show-duration="false"
                    :item="{ cover_thumb_url: item.cover_full, ...item, rating: item.play_count }"
                  />
                </div>
              </div>
            </div>
          </dx-list>
        </van-tab>
        <van-tab class="h-full" title="评论">
          <div class="h-full flex flex-col">
            <div class="thin-line" />
            <div class="flex-1 overflow-auto">
              <dx-list
                :loading="loading_comments"
                :pullup="_getComments"
                :pull-down-refresh="refreshComments"
                empty-tip="好想被你填满"
                :is-empty="isEmpty"
                :is-end="isEnd"
              >
                <div class="dx-grid-1 my-2">
                  <comment-item
                    v-for="item in listData"
                    :id="data.detail?.id"
                    :key="item.id"
                    :item="item"
                    item-key="mv_id"
                    avatar-key="avatar_url"
                    comment-key="commentId"
                    more-api="api/mvComment/reply"
                    @comment="onBeforeComment"
                    @load-more="onLoadComment"
                  >
                    <template #right="{ comment }">
                      <dx-btn-like
                        :id="Number(route.query.id)"
                        :like="comment.is_like === 1"
                        :api="API_MAP.like_comment[mvType]"
                        :likes="comment.like_num"
                        align="row"
                        :params="{
                          comment_id: comment.id,
                        }"
                        :axios-config="{ successCode: 1 }"
                        :use-toast="false"
                      />
                    </template>
                  </comment-item>
                </div>
              </dx-list>
            </div>

            <dx-comment-input
              v-model="commentValue"
              v-model:reply="reply"
              content-key="content"
              user-key="member"
              api="api/cartoon/comment"
              :axios-config="{ successCode: 1 }"
              :params="{ commentId: reply.id, id: route.query.id }"
              @success="refreshComments"
              @submit="onComment"
            />
          </div>
        </van-tab>
      </dx-tabs>
    </div>

    <!-- 非vip 观看分享提示 -->
    <dx-share-popup v-model:show="shareLayer" title="" />
    <!-- 金币提示弹框 -->
    <buy-popup v-model:show="buyLayer" :video-info="data.detail" @submit="onPay" />

    <van-overlay z-index="10" :show="paying">
      <dx-loading />
    </van-overlay>

    <video-report-popup
      v-model:show="videoReport"
      :list="reportTypeList"
      title="请选择投诉理由"
      @submit="addReport"
    />
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/player.css';
.container {
  --van-tab-font-size: 15px;

  :deep(.dx-tabs) {

    .van-tab--active {
      transform: scale(1);
    }

    .van-tab__text {
      font-size: 14px;
      color: #fff;
    }
  }

  .video-box {
    .btn-back {
      border-radius: 22px;
      background-color: rgba(0, 0, 0, 0.3);
    }
  }
}
</style>
