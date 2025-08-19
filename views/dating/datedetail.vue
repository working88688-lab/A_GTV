<script setup lang="ts">
import type { DatingComment, DatingDetail } from '~/types'

const __ = useNuxtApp()
const route = useRoute()

const { id } = route.query
const showDialog = ref(false)

const {
  data: detailData,
  loading: _loading,
  execute: refresh,
} = useMyFetch<DatingDetail>({
  api: 'api/girl/detail',
  immediate: true,
  routeQueries: ['id'],
  fields: 'detail',
})

const { listData, isEmpty } = useFetchList<DatingComment>({
  api: 'api/girl/list_comment',
  immediate: true,
  params: {
    id,
    size: 1000,
  },
})

const showCost = computed(() => {
  return !detailData.value.free_unlock
})

function onPay() {
  refresh()
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <div class="DatingDetail-wrap">
        <div class="DatingDetail-albums">
          <dx-swipe
            v-if="detailData.items?.length"
            :is-link="false"
            :list="detailData.items?.map((item, id) => ({ img_url: item.url, id: item.url }))"
          />
        </div>
        <div class="DatingDetail-label">
          <p class="title text-white">
            {{ detailData.title }}
          </p>
          <div class="DatingDetail-label-bottom">
            <div class="DatingDetail-label-bottom-left">
              <img src="~/assets/images/short/youhui.png">
              <span>线下体验减免100元</span>
            </div>
            <div class="DatingDetail-label-bottom-right">
              <img src="~/assets/images/short/baozhengjin.png">
              <span>赔付保证金20000元</span>
            </div>
          </div>
        </div>

        <div class="DatingDetail-baseInfo">
          <div class="DatingDetail-row">
            <span class="label">
              <img src="~/assets/images/short/city.png">
              城市：
            </span>
            <span>{{ detailData.cityName }}</span>
          </div>
          <div class="DatingDetail-row">
            <span class="label">
              <img src="~/assets/images/short/item.png">
              项目：
            </span>
            <span>{{ detailData.girl_service_type }}</span>
          </div>
          <div class="DatingDetail-row">
            <span class="label">
              <img src="~/assets/images/short/money.png">
              价格：
            </span>
            <span class="orange">{{ detailData.girl_price }}</span>
          </div>
          <div class="DatingDetail-row">
            <span class="label">
              <img src="~/assets/images/short/info.png">
              资料：
            </span>
            <span>{{ detailData.girl_age }}岁 / {{ detailData.girl_height }}cm / {{ detailData.girl_cup }}罩杯</span>
          </div>
          <div class="DatingDetail-row" :style="{ alignContent: 'flex-start', alignItems: 'flex-start' }">
            <span class="label">
              <van-icon name="comment" />
              简介：
            </span>
            <pre>{{ detailData.desc }}</pre>
          </div>
        </div>

        <div class="DatingDetail-unlock">
          <div class="DatingDetail-row">
            <span class="custom-label">
              <img src="~/assets/images/short/phone.png">
              联系方式：
            </span>
            <div>
              <span v-if="!detailData.is_pay" class="mr-1">
                <span v-if="detailData.free_unlock" class="whitespace-nowrap text-primary">
                  免费解锁(剩余{{ detailData.free_unlock }}次)
                </span>
                <template v-else>{{ detailData.buy_price }}汤币解锁</template>
              </span>
              <span class="orange">
                <div class="whitespace-pre-line" v-if="detailData.is_pay">{{ detailData.phone }}</div>
                <div v-else :style="{ alignContent: 'center', alignItems: 'center' }" @click="showDialog = true">
                  <img src="~/assets/images/short/unlock.png">
                  立即解锁
                </div>
              </span>
            </div>
          </div>
        </div>

        <div class="DatingDetail-comment">
          <div class="DatingDetail-comment-label">
            <span>体验评论</span>
          </div>

          <div class="DatingDetail-comment-list">

            <dx-empty class="mt-2" v-if="isEmpty"></dx-empty>
            
            <div
              v-for="(item, index) in listData"
              :key="index"
              class="DatingDetail-comment-list-item"
              :class="{
                'van-hairline--bottom': index !== listData.length - 1,
              }"
            >
              <div class="DatingDetail-comment-list-item-label">
                <div class="avatar">
                  <dx-image :src="item?.member?.thumb_url" />
                </div>
                <div class="right">
                  <p>{{ item?.member?.nickname ?? '游客' }}</p>
                  <p>体验时间 {{ item?.enjoy_str }}</p>
                </div>
              </div>
              <div class="DatingDetail-comment-list-bottom">
                <div class="images flex overflow-hidden">
                  <dx-image
                    v-for="(img, _index) in item.image_list"
                    :key="_index"
                    :index="_index"
                    preview
                    :group-id="`dating-${id}`"
                    :src="img.url"
                  />
                </div>
                <div class="comment-content">
                  <pre>{{ item.comment }}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-show="!_loading" class="DatingDetail-float-bottom grid grid-cols-4">
        <dx-btn-like
          :id="route.query.id"
          class="flex-col-center"
          :like="detailData.is_like === 1"
          api="api/girl/toggle_like"
          :use-toast="false"
          icon="like-o"
          active-icon="like"
          :size="0.48"
        >
          <template #default>
            喜欢
          </template>
        </dx-btn-like>
        <dx-link class="flex-col-center" :to="`/share/index?id=${detailData.id}`">
          <img src="~/assets/images/short/share2.png">
          <span>分享</span>
        </dx-link >

      <dx-button v-if="detailData.is_pay" :to="`/dating/dcomment?id=${detailData.id}`" class="col-span-2 !rounded-none !h-full">
        评价
      </dx-button>
      <dx-button class="col-span-2 !h-full !rounded-none" v-else  @click="showDialog = true">
       解锁联系方式
      </dx-button>
    </div>

    <van-icon class="btn-back" color="#fff" size="0.8rem" name="arrow-left" @click="$router.back" />

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:show="showDialog"
      api="/api/girl/buy"
      :params="{ id: route.query.id, type: showCost ? 0 : 1 }"
      :pay-type="showCost ? 1 : 0"
      success-text="解锁成功"
      title="解锁约炮"
      submit-text="立即解锁"
      :coins="detailData.buy_price || 0"
      :success-handler="res => !(res.status !== 200 || res.data?.status === 600)"
      :free-num="detailData.free_unlock"
      type="girl"
      @pay:success="onPay"
    >
      <!-- <div class="flex items-center justify-between px-1" v-if="detailData.free_unlock">
        <span>免费解锁</span>
        <span class="text-primary">剩余次数{{ detailData.free_unlock }}</span>
      </div> -->
    </dx-buy-popup>
  </div>
</template>

<style lang="less" scoped>
.footer-container {
  padding: 20px;
}
:deep(.van-swipe-item) {
  height: 350px;
  width: 375px;
}
.tip {
  font-size: 14px;
  margin-bottom: 12px;
  text-align: center;
}
.btn-vip {
  margin-bottom: 12px;
}
.btn-back {
  position: absolute;
  left: 10px;
  top: 10px;
}
.container {
  color: #cccccc;
  background-color: #343434;
  position: relative;
}

:deep(.van-hairline--bottom:after) {
  border-color: #434343;
}
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
}
.scroll-container {
  overflow: auto;
}
:deep(.van-icon) {
  margin-right: 2px;
}
.custom-label {
  width: 90px;
  display: flex;
  align-items: center;
}
.title {
  font-size: 18px;
  margin-bottom: 4px;
}

:deep(.van-swipe-item) {
  height: 350px !important;
  img {
    object-fit: cover !important;
  }
}
.DatingDetail-float-bottom {
  width: 100%;
  height: 50px;
  z-index: 10;
  font-size: 12px;
  border-top: 1px solid #434343;
  img {
    width: 16px;
    height: 16px;
    display: inline-flex;
    object-fit: contain;
  }
}

.DatingDetail-wrap {
  display: flex;
  flex-flow: column;

  .DatingDetail-albums {
    height: 350px;
  }

  .DatingDetail-label {
    display: flex;
    flex-flow: column;
    padding: 0.2rem;

    .DatingDetail-label-bottom {
      display: flex;
      align-content: center;
      align-items: center;

      .DatingDetail-label-bottom-left,
      .DatingDetail-label-bottom-right {
        flex: 1;
        display: flex;
        align-items: center;
        align-content: center;
        font-size: 14px;

        img {
          width: 14px;
          height: 14px;
          margin-right: 4px;
          object-fit: contain;
        }
      }

      .DatingDetail-label-bottom-left {
        color: #ed5a35;
      }

      .DatingDetail-label-bottom-right {
        color: #5db84d;
      }
    }
  }

  .DatingDetail-baseInfo {
    display: flex;
    flex-flow: column;
    background-color: #343434;
    border-radius: 4px;
    padding: 8px 0;

    .DatingDetail-row {
      display: flex;
      align-items: flex-start;
      align-content: center;
      width: 100%;
      padding: 8px;
      font-size: 0.35rem;
      .label {
        width: 60px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
      }
      img {
        width: 14px;
        height: 14px;
        margin-right: 2px;
        object-fit: contain;
      }

      span,
      pre {
        display: flex;
        align-content: center;
        align-items: center;
        white-space: pre-line;
        margin: 0;

        &.orange {
          color: #f16432;
        }
      }
    }
  }

  .DatingDetail-unlock {
    display: flex;
    flex-flow: column;
    background-color: #343434;
    border-radius: 4px;
    padding: 8px 0;
    margin-top: 12px;
    margin-bottom: 12px;

    .DatingDetail-row {
      display: flex;
      align-items: center;
      align-content: center;
      width: 100%;
      padding: 8px;
      font-size: 0.35rem;

      img {
        width: 12px;
        height: 12px;
        margin-right: 2px;
        object-fit: contain;
      }

      div {
        display: flex;
        flex: 1;

        span {
          flex: 1 !important;
        }
      }

      pre {
        display: flex;
        flex: 1;
        align-content: center;
        align-items: center;
        white-space: pre-line;
      }
    }
  }

  .DatingDetail-comment {
    padding-bottom: 24px;
    .DatingDetail-comment-label {
      padding: 0.2rem;
      padding-top: 0;
      padding-bottom: 0.4rem;
      border-bottom: 1px solid #434343;
      span {
        color: #ffffff;
        font-size: 16px;
      }
    }

    .DatingDetail-comment-list {
      display: flex;
      flex-flow: column;

      .DatingDetail-comment-list-item {
        display: flex;
        width: 100%;
        padding: 0.2rem;
        margin-top: 4px;
        flex-flow: column;

        .DatingDetail-comment-list-item-label {
          display: flex;
          width: 100%;
          align-items: center;
          align-content: center;

          .right {
            display: inline-flex;
            flex: 1;
            flex-flow: column;
            padding-left: 4px;

            p {
              margin: 0;
              padding: 0;
              font-size: 12px;

              &:last-child {
                font-size: 14px;
                color: #8e8e8e;
              }
            }
          }
        }

        .DatingDetail-comment-list-bottom {
          display: flex;
          width: 100%;
          flex-flow: column;
          padding: 8px 0 0 1.3rem;
          .images {
            img {
              width: 1.95rem !important;
              height: 1.95rem !important;
              display: inline-flex !important;
              margin: 0 4px !important;

              &:first-child {
                margin-left: 0 !important;
              }
            }
          }

          .comment-content {
            background-color: #343434;
            pre {
              margin: 0;
              padding: 0;
              display: flex;
              white-space: pre-line;
            }
          }
        }
      }
    }
  }
}

.orange {
  color: #f16432;
}
</style>
