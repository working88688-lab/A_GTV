<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-11-14 21:36:35
 * @Description: 视频播放
-->
<script setup lang="ts">
import type { CommentItem, MvData, VideoItem } from '~/types'

const __ = useNuxtApp()

const id = ref('')
const playerRef = ref()
const route = useRoute()
const router = useRouter()
const commentInputValue = ref('')
const paying = ref(false)

const previewEnd = ref(false)
// 推荐列表
const recommendList = ref<VideoItem[]>()
// 举报类型
const reportTypeList = ref<string[]>([])

// let isFristRender = true
const { value: buyLayer, open: showBuyLayer } = useBoolean()
const { value: payLayer, open: showPayLayer, close: closePayLayer } = useBoolean()
const { value: groupLayer, open: showGroupLayer, close: closeGroupLayer } = useBoolean()
const { value: shareLayer, open: showShare, close: closeShare } = useBoolean()
const { value: hejiLayer, open: showHejiLayer, close: closeHejiLayer } = useBoolean()
// const { value: showLook, open: showLookLayer } = useBoolean()
const { value: videoReport, open: showReport, close: closeReport } = useBoolean()
const {
  data,
  loading,
  execute: fetchVideo,
} = useGtvFetch<MvData>({
  api: 'api/mvnew/detail',
  useShallowRef: false,
  params: { id: route.query.id },
  success() {
    if (data.value.topic_mv?.length) {
      console.log(toRaw(data.value.row), 99);
      
      useDb('collect', toRaw(data.value.row))
    }
    else {
      useDb('videos', toRaw(data.value.row))
    }
  },
})

const play_url = computed(() => {
  const { is_club, is_pay, isfree, preview_video } = data.value.row
  if (is_club || is_pay || (isfree && __.$Store.user.u.vip_level)) {
    return data.value.row.source_240 || preview_video
  }
  return preview_video
})

const {
  listData,
  loading: loading_comments,
  execute: getComments,
  reset,
  isEmpty,
  isEnd,
  refresh,
} = useFetchGtvList<CommentItem>({
  api: 'api/comments/list',
  params: { limit: 15, id: route.query.id },
})

// const {
//   data: ticket,
//   loading: loading_ticket,
//   execute: getTickets,
// } = useGtvFetch<any>({
//   api: 'api/user/myMvTicket',
//   params: {
//     page: 1,
//     type: 'init',
//   },
// })
async function onUseTicket(ticket_id: number) {
  paying.value = true
  closePayLayer()
  try {
    const res = await __.$Api.Video.checkinTicket({
      mv_id: route.query.id,
      ticket_id,
    })
    paying.value = false
    if (res.data && res.data.code === 0) {
      onPay()
    }
    __.$Alert({
      message: res.data?.msg ?? res.msg,
    })
  }
  catch (error) {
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

const mv_resource_type = computed(() => {
  return data.value.row?.is_original === 1
    ? 'mv_original'
    : data.value.row?.is_feature === 1
      ? 'mv_feature'
      : 'mv'
})

function pauseVideo() {
  playerRef.value?.pause?.()
}
const dynamic = useDynamicStore()
function _showRewardLayer() {
  router.push(`/player/reward?id=${route.query.id}`)

  dynamic.update_cache('REWARD', {
    id: route.query.id,
    user: data.value.row.user,
  })
  pauseVideo()
}
function onVideoEnd() {
  if (data.value?.row?.preview_tip) {
    previewEnd.value = true
  }
}

function onLike() {
  data.value.row.is_like = !data.value.row.is_like
}

function beforePay() {
  if (data.value.row?.coins) {
    showPayLayer()
  }
  else {
    showShare()
  }
}

function onPay() {
  fetchVideo({
    id: route.query.id,
  }).then(() => {
    previewEnd.value = false
  })
}

function _showGroupLayer() {
  __.$Api.gtvVideo.toggleLike({
    id: id.value,
  }).then((res) => {
    if (!res.data)
      return
    // 点赞
    if (!data.value.row.is_like) {
      data.value.row.is_like = 1
      data.value.row.like++
    }
    else {
      data.value.row.is_like = 0
      data.value.row.like--
    }
  })
}
const { onTip } = useAndroid()
function _getComments() {
  return getComments({
    mv_id: route.query.id,
    lastId: listData.value.length > 0 ? listData.value[listData.value.length - 1].id : 0,
  })
}
function refreshComments() {
  return refresh({
    mv_id: route.query.id,
    lastId: 0,
  })
}
function onComment() {
  if (!commentInputValue.value) {
    return __.$Toast('请输入内容')
  }
  __.$Api.Video.pushComment({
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
function init_fetch(id: any) {
  fetchVideo({
    id,
  })
  getComments({
    mv_id: id,
    lastId: 0,
  })
  getRecommendList(id)
  getReportType()
}
function onBack() {
  id.value = ''
  reset()
  // @ts-ignore
  data.value = {}
  closeGroupLayer()
  commentInputValue.value = ''
  previewEnd.value = false
}
// 获取推荐
function getRecommendList(id: any) {
  __.$Api.gtvVideo.getVideoDetailRecommend({
    id,
  }).then((res) => {
    recommendList.value = res.data.list
  })
}
// 获取投诉类型
function getReportType() {
  __.$Api.gtvVideo.getReportType().then((res) => {
    reportTypeList.value = res.data
  })
}
// 投诉
function addReport(content: string) {
  __.$Api.gtvVideo.videoReportPush({
    content,
    mv_id: id.value,
  }).then(() => {
    __.$Toast('举报信息已提交～')
  })
}

onActivated(() => {
  if (!id.value || (id.value && id.value !== route.query.id)) {
    onBack()
    id.value = route.query.id as string
    init_fetch(route.query.id)
  }
})

useActivatedEventListener(window, 'popstate', onBack)

onBeforeRouteUpdate(async (to) => {
  previewEnd.value = false
  await nextTick()
  id.value = to.query.id as string
  // isFristRender = true
  closeHejiLayer()
  init_fetch(to.query.id)
})

useListener('cache', async (cacheData) => {
  if (cacheData.type === 'follow') {
    if (data.value.row.user.uuid === cacheData.data.uuid) {
      data.value.row.user.is_follow = cacheData.data.is_attention
    }
  }
})

const { onBeforeComment, reply, commentValue } = useComment()
</script>

<template>
  <div v-if="id" :key="id" class="container relative">
    <div class="video-box">
      <dx-loading v-if="loading" color="#fff" />
      <video-placeholder v-else-if="previewEnd" :coins="data.row?.coins" @confirm="beforePay" />

      <xg-player
        v-else
        ref="playerRef"
        :active="!!id && !groupLayer"
        :src="play_url"
        :poster="data.row?.cover_thumb_url"
        :preview-config="{
          mode: +!!data?.row?.preview_tip,
        }"
        :autoplay="false"
        @end="onVideoEnd"
      />

      <div
        v-show="data?.row?.preview_tip && !previewEnd"
        :class="{
          'is-vip': data.row?.isfree,
        }"
        class="preview-tip"
        @click="beforePay"
      >
        <div>{{ data?.row?.preview_tip }}</div>
      </div>
      <van-icon
        color="#fff"
        name="arrow-left"
        size="0.6rem"
        class="btn-back"
        @click="$router.back"
      />
    </div>

    <div class="scroll-container relative">
      <dx-tabs
        shrink
        theme="line"
        title-active-color="var(--dx-base3-color)"
        title-inactive-color="var(--dx-base8-color)"
        class="pt-1"
        gap="10px"
      >
        <template #nav-right>
          <div class="report flex-center absolute right-1.5" @click="showReport">
            <img class="w-[22px]" src="~/assets/images/video/report_icon.png" alt="">
            <span class="text-base8">举报</span>
          </div>
        </template>

        <van-tab title="详情">
          <div class="thin-line" />
          <dx-list>
            <div class="dx-list">
              <div class="info-top">
                <div class="info-title flex items-center">
                  <p class="text-base3 line-clamp-2 flex-1">
                    {{ data.row?.title }}
                  </p>
                  <p class="flex-center ml-1.5 text-default">
                    简介 <nuxt-icon class="text-3xl" name="arrow-right" />
                  </p>
                </div>
                <div class="play-info flex items-center justify-between">
                  <span>
                    播放次数:{{ data.row?.rating }}
                  </span>
                  <div class="btn-list flex-center">
                    <dx-link to="/share/index" class="info-btn-item flex-center gap-0.5 mr-2.1">
                      <nuxt-icon class="text-4xl mb-[2px]" name="share" />
                      分享
                    </dx-link>
                    <div class="info-btn-item flex-center gap-0.5" @click="_showGroupLayer">
                      <nuxt-icon v-if="data.row?.is_like" class="text-4xl mb-[2px] text-mred" name="heart" />
                      <nuxt-icon v-else class="text-4xl mb-[2px]" name="heart-line" />
                      <span>{{ data.row?.like }}</span>
                    </div>
                  </div>
                </div>
                <div class="info-tagList">
                  <dx-tag
                    v-for="(item, index) in data.row?.tags_list"
                    :key="index"
                    symbol=""
                    :to="`/tag?_type=video&title=${item}&name=${item}`"
                    :text="item"
                  />
                </div>
                <!-- <div class="grid grid-cols-4 gap-2 van-hairline--top pt-2 my-1">
                  <div class="info-btn-item" @click="_showGroupLayer">
                    <img v-if="data.row?.is_like" src="~/assets/image-icons/like.png">
                    <img v-else src="~/assets/image-icons/dislike.png">
                    <span>喜欢</span>
                  </div>
                  <div class="info-btn-item" @click="onLookmv">
                    <img src="~/assets/image-icons/want.png">
                    <span>求续集</span>
                  </div>
                  <div class="info-btn-item" @click="_showRewardLayer">
                    <img src="~//assets/image-icons/coin.png">
                    <span>打赏</span>
                  </div>
                  <div class="info-btn-item" @click="onTip">
                    <img src="~/assets/image-icons/download.png">
                    <span>下载</span>
                  </div>
                </div> -->
              </div>

              <template v-if="data.topic_mv?.length > 0">
                <van-cell
                  class="heji-link"
                  :border="false"
                  is-link
                  @click="showHejiLayer"
                >
                  <template #title>
                    <div class="collect-title flex items-center justify-between">
                      <div class="flex-center gap-0.5">
                        <img class="size-3" src="~/assets/images/video/detail_xj.png" alt="">
                        <span class="text-base3 text-default">选集</span>
                      </div>
                      <div class="flex-center gap-2.5">
                        <p class="flex-center">
                          <!-- <img v-if="data.row?.topic.is_like" class="size-3" src="~/assets/images/video/detail_yzj.png" alt=""> -->
                          <img class="size-2 mr-0.5" src="~/assets/images/video/detail_zj.png" alt="">
                          <span class="text-base3 text-base">追剧</span>
                        </p>
                        <p class="text-base3 text-base">
                          共{{ data.topic_mv?.length }}集
                        </p>
                      </div>
                    </div>
                  </template>
                </van-cell>
                <dx-x-list>
                  <div class="collect-list">
                    <collect-item
                      v-for="item in data.topic_mv"
                      :id="id"
                      :key="item.id"
                      :item="item"
                    />
                  </div>
                </dx-x-list>
              </template>

              <div class="flex items-center justify-between">
                <dx-avatar-info :key="data.row?.user?.uuid" :item="data.row?.user" />
                <dx-btn-follow
                  class="ml-1.5"
                  :attention="data.row?.user.is_attention"
                  :uid="data.row?.user.uid"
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

              <dx-ads class="mt-1.5" :list="data.ads">
                <template #item="{ item }">
                  <div class="aspect-h-2 aspect-w-7">
                    <dx-image fit="fill" :src="item.img_url" :alt="item.title" />
                  </div>
                </template>
              </dx-ads>

              <div v-if="recommendList?.length" class="info-recommend">
                <p class="info-recommend-title flex items-center gap-0.5">
                  <img class="size-3" src="~/assets/image-icons/tuijian_icon.png" alt="">
                  <span class="text-base3">为您推荐</span>
                </p>
                <div class="grid gap-1">
                  <video-card-h
                    v-for="(item) in recommendList"
                    :key="item.id"
                    :show-comment="false"
                    replace
                    :item="item"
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
                    :id="data.row?.id"
                    :key="item.id"
                    :item="item"
                    item-key="mv_id"
                    avatar-key="thumb"
                    comment-key="commentId"
                    more-api="api/mvComment/reply"
                    @comment="onBeforeComment"
                    @load-more="onLoadComment"
                  >
                    <template #right="{ comment }">
                      <dx-btn-like
                        :id="Number(route.query.id)"
                        :like="comment.hasLike"
                        api="api/comments/liking"
                        :likes="comment.likes"
                        align="row"
                        :params="{
                          commentId: comment.id,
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
              content-key="comment"
              user-key="member"
              api="api/comments/create"
              :axios-config="{ successCode: 251 }"
              :params="{ commentId: reply.id, mv_id: route.query.id }"
              @success="refreshComments"
              @submit="onComment"
            />
          </div>
        </van-tab>
      </dx-tabs>
    </div>

    <van-overlay z-index="10" :show="paying">
      <dx-loading />
    </van-overlay>

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:paying="paying"
      v-model:show="payLayer"
      title="购买视频"
      api="api/Chargevideo/buy"
      ticket-api="api/userbuy/checkByTicket"
      :params="{ id: route.query.id }"
      :ticket-params="{ mv_id: route.query.id }"
      :coins="data.row?.coins ?? 0"
      :style="{ height: 'auto', width: '100%' }"
      :success-handler="res => res.status === 1"
      :type="mv_resource_type"
      :is-aw="data.row?.is_aw"
      :videoTitle="data.row?.title"
      :nickname="data.row?.user.nickname"
      @pay:success="onPay"
    >
      <!-- <template v-if="ticket.length">
        <p class="my-1 px-1 text-xl font-medium">
          免费观影券
        </p>
        <div class="scroll-container !overflow-auto">
          <dx-list
            :loading="loading_ticket"
            :empty-size="['2.3rem', '2rem']"
            empty-tip="没有观影券？快去参加活动免费领取吧"
            :is-empty="ticket.length === 0"
          >
            <div class="dx-list">
              <tiket-item
                v-for="(item, index) in ticket"
                :key="index"
                :item="item"
                @click="onUseTicket(item.id)"
              />
            </div>
            <template #empty>
              <img class="!w-12 !object-contain" src="~/assets/images/guanying_empty.png">
            </template>
          </dx-list>
        </div>
      </template> -->
    </dx-buy-popup>
    <!-- 预览VIP提示框 -->
    <dx-share-popup v-model:show="shareLayer" type="mv" show-cancel />
    <!-- 预览汤币购买提示框 -->
    <buy-popup v-model:show="buyLayer" :video-info="data.row" @submit="showPayLayer" />
    <!-- <tags-popup v-model:show="tagsLayer" :name="tag" /> -->
    <collect-popup
      :id="id"
      v-model:show="hejiLayer"
      :list="data.topic_mv"
      :title="data.collect?.row?.title"
    />
    <!-- <look-mv-popup v-model:show="showLook" :data="data.row" /> -->
    <!-- 举报 -->
    <video-report-popup
      v-model:show="videoReport"
      :list="reportTypeList"
      title="请选择投诉理由"
      @submit="addReport"
    />

    <group-popup
      :id="id"
      v-model:show="groupLayer"
      :coins="data.row?.coins ?? 0"
      @submit="onLike"
    />
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/player.css';

.tag-item1 {
  display: flex;
  align-items: center;
  color: #ed9f2f;
  font-size: 0.3rem;
  background-color: #524632;
  border-radius: 8px;
  padding: 2px 5px;
  margin-right: 10px;
  margin-bottom: 8px;
  img {
    width: 0.3rem;
    height: 0.3rem;
    margin-right: 3px;
  }
}
</style>
