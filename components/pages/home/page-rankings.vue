<script setup lang="ts">
import itemIcon1 from '~/assets/images/home/rankings/icon_1.png'
import itemIcon2 from '~/assets/images/home/rankings/icon_2.png'
import itemIcon3 from '~/assets/images/home/rankings/icon_3.png'
import itemIcon4 from '~/assets/images/home/rankings/icon_4.png'
import userIcon1 from '~/assets/images/home/rankings/user_king_1.png'
import userIcon2 from '~/assets/images/home/rankings/user_king_2.png'
import userIcon3 from '~/assets/images/home/rankings/user_king_3.png'
import { type ApiLike, Rankings } from '~/types'

const props = defineProps<{
  api: string
  tabType: Rankings
  subType: string
}>()

const __ = useNuxtApp()
const icons = [itemIcon1, itemIcon2, itemIcon3, itemIcon4]
const userIcons = [userIcon1, userIcon2, userIcon3]

const { loading, result, isEmpty, isEnd, refresh } = useFetchGtvList<any>({
  api: getCurrentTabData(props.api) as unknown as ApiLike,
  immediate: true,
  params: {
    type: props.subType,
  },
  success() {},
})

// 获取数据
function getCurrentTabData(url: string) {
  return __.$Api.createGtvApi({ url, method: 'post' })
}
</script>

<template>
  <div class="container relative">
    <dx-list
      :is-end="isEnd"
      :is-empty="isEmpty"
      :loading="loading"
      :pull-down-refresh="refresh"
    >
      <!-- 达人榜 -->
      <template v-if="props.tabType === Rankings.USER">
        <div
          v-for="(item, index) in result.data"
          :key="item.id"
          class="rank-user mb-2.2 px-1 flex justity-between items-center"
        >
          <div class="rank-num">
            <img
              v-if="index < 3"
              class="size-[28px]"
              :src="userIcons[index]"
              alt=""
            >
            <b v-else class="text-xl">{{ index < 9 ? `0${index + 1}` : (index + 1) }}</b>
          </div>
          <dx-avatar :item="item" :size="1.33" avatar-key="avatar_url" />
          <div class="card-info ml-[15px]">
            <h3 class="line-clamp-2 text-base3 text-default">
              {{ item.nickname }}
            </h3>
            <p class="text-sm text-base8">
              {{ item.videos_count }}部作品
            </p>
          </div>
          <div class="text-sm text-base8">
            收入:
            <span class="text-myellow">{{ item.coins_total }}G币</span>
          </div>
        </div>
      </template>
      <!-- 热门、剧集 -->
      <template v-else>
        <dx-stack-link
          v-for="(item, index) in result.data"
          :id="item.id"
          :item="item"
          :class="`rank-item rank-${props.tabType} flex w-full items-center mb-2.2 px-1`"
        >
          <dx-cover class="card-item-thumb mr-1" :poster="item[props.tabType === Rankings.GV ? 'cover_thumb_url' : 'image_url']">
            <div class="rank-num">
              <p class="text-sm" v-if="index > 2">{{ index + 1 }}</p>
              <img :src="index <= 2 ? icons[index] : icons[3]" alt="">
            </div>
            <p class="card-rating flex items-center text-base3 pl-1.5">
              {{ props.tabType === Rankings.GV ? `${item.rating}次播放` : item.tip }}
            </p>
          </dx-cover>

          <div class="card-info flex flex-col justify-between h-full text-base3 text-sm">
            <h3 class="line-clamp-2">
              {{ item.title }}
            </h3>

            <template v-if="props.tabType === Rankings.GV">
              <div class="flex items-center gap-0.75">
                <dx-avatar :item="item.user" avatar-key="avatar_url" :avatar-props="{ size: 0.88 }" />
                <span>{{ item.user.nickname }}</span>
              </div>
              <p class="text-base8">
                {{ item.like }}点赞
              </p>
            </template>

            <dx-x-list v-else :scrollbar="false">
              <div class="flex">
                <div class="tag">
                  {{ item.type }}
                </div>
                <div class="tag">
                  {{ item.play_count }}播放
                </div>
                <div class="tag">
                  {{ item.like_count }}点赞
                </div>
              </div>
            </dx-x-list>
          </div>
        </dx-stack-link>
      </template>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.rank-user {

  .rank-num {
    margin-right: 9px;
    color: #888799;
    width: 28px;
    text-align: center;
  }

  .card-info {
    flex: 1;
    max-width: 184px;
  }

}

.rank-item {
  height: 96px;

  .card-item-thumb {
    position: relative;
    width: 171px;
    height: 100%;

    .rank-num {
      position: absolute;
      top: 0;
      left: 0;

      img {
        width: 26px;
      }

      p {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: var(--color-text);
      }
    }

    .card-rating {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 50px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));
    }
  }
  .card-info {
    flex: 1;
    max-width: calc(100% - 161px);
  }
}

.rank-tv {
  height: 137px;

  .card-item-thumb {
    width: 111px;
  }

  .card-info {
    max-width: calc(100% - 111px);

    .tag {
      margin: 12px;
      height: 20px;
      padding: 0 5px;
      line-height: 20px;
      text-align: center;
      font-size: 11px;
      color: var(--dx-base8-color);
      width: -moz-max-content;
      width: max-content;
      background: var(--dx-base10-color);
      border-radius: 2px;
    }
  }
}
</style>
