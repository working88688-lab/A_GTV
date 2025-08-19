<script setup lang="ts">
import type { NudeItem } from '~/types'

interface Detail {
  detail: NudeItem
}

const route = useRoute()
// const { u: user } = storeToRefs(useUserStore())
const { data, execute, loading } = useMyFetch<Detail>({
  api: 'api/chat/detail_chat',
})

const { listData, loading: loadingComments, execute: _getComments, refresh: _refresh, reset, isEmpty, isEnd } = useFetchList<any>({
  api: 'api/chat/list_comment',
})

function getComments() {
  const id = route.query.id

  return _getComments(({
    id,
  }))
}

const { key } = useKeepAlive({
  reset() {
    // @ts-ignore
    data.value = {}
    reset()
  },
  active() {
    execute({
      id: route.query.id,
    })
    getComments()
  },
})
</script>

<template>
  <dx-page :key="key" :loading="loading" scroll-title>
    <template #default>
      <dx-list
        :loading="loadingComments"
        :pull-down-refresh="getComments"
        :is-empty
        :is-end
      >
        <dx-swipe :list="data.detail?.girl_pics_url?.map(img_url => ({ img_url }))">
          <template #item="{ item }">
            <div class="aspect-h-9 aspect-w-16">
              <dx-image fit="cover" :src="item.img_url" :alt="item.title" />
            </div>
          </template>
        </dx-swipe>
        <div class="px-1">
          <div class="flex py-1">
            <div>
              <div class="text-xl">
                {{ data.detail?.title }}
              </div>
              <div class="text-sm text-base3">
                {{ data.detail?.buy_num ?? 0 }}人聊过
              </div>
            </div>

            <div class="flex ml-auto text-sm">
              <dx-link to="/share/index" class="flex-col-center mr-2.5">
                <nuxt-icon class="text-4xl mb-[2px]" name="share" />
                分享
              </dx-link>
              <dx-btn-like
                :id="route.query.id"
                class="mr-2"
                :like="data.detail?.is_like === 1"
                :likes="data.detail?.like_num"
                :size="0.6"
                api="api/chat/toggle_like"
                :use-toast="false"
                icon="like-o"
                active-icon="like"
              />
              <dx-btn-like
                :id="route.query.id"
                :like="data.detail?.is_favorite === 1"
                :likes="data.detail?.favorites"
                :size="0.6"
                api="api/chat/favorite"
                :use-toast="false"
                icon="star-o"
                active-icon="star"
                active-color="var(--dx-yellow-color)"
              />
            </div>
          </div>

          <div class="p-1 bg-base2 rounded-sm text-normal">
            <h4 class="text-xl mb-0.5">
              基本信息
            </h4>
            <div class="grid grid-cols-1 gap-0.5">
              <div class="flex">
                <span class="text-base3 flex-shrink-0">个人资料：</span>
                <div class="flex-1">
                  {{ data.detail?.girl_age }}岁/{{ data.detail?.girl_height }}cm/{{ data.detail?.girl_weight }}kg/{{ data.detail?.girl_cup }}罩杯
                </div>
              </div>
              <div class="flex">
                <span class="text-base3">消费情况：</span>{{ data.detail?.per_minute_price }}汤币/分钟
              </div>
              <div class="flex">
                <span class="text-base3 flex-shrink-0">服务项目：</span>
                <div class="flex-1">
                  {{ data.detail?.girl_service_type }}
                </div>
              </div>
              <div class="flex">
                <span class="text-base3">是否露脸：{{ data.detail?.type ? '是' : '否' }}</span>
              </div>
            </div>
          </div>
          <dx-lock class="mt-1.5" :has-right="false">
            <template #hidden>
              <div class="text-myellow">
                联系方式：*******已隐藏
              </div>
            </template>
          </dx-lock>
          <div class="mt-2 pb-1.5">
            <div class="mb-1">
              车友评价
            </div>
            <comment-item
              v-for="item in listData"
              :id="data.detail?.id"
              :key="item.id"
              user-key="member"
              is-sub
              create-key="create_str"
              content-key="content"
              class="van-hairline--bottom"
              :item="item"
            />
          </div>
        </div>
      </dx-list>
    </template>

    <template #footer>
      <div class="px-1 mb-1">
        <dx-button :to="`/dating/nude-buy?id=${route.query.id}`" block :round="false">
          立即预约
        </dx-button>
      </div>
    </template>
  </dx-page>
</template>

<style lang="postcss" scoped>
.post-tabs {
  :deep(.van-tabs__wrap) {
    background-color: var(--dx-container-color);
  }
}

.post-topic-header {
  width: 100%;
  height: 160px;
  background-repeat: no-repeat;
  background-size: cover;

  padding-top: calc(var(--van-nav-bar-height) + 2px);
  position: relative;
  background-position: center;

  &::before {
    position: absolute;
    background-color: rgba(0, 0, 0, 0.5);
    content: '';
    display: block;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
  }
}

.first-no-padding {
  :deep(.van-tab:first-child) {
    margin-left: -8px;
  }
}
</style>
