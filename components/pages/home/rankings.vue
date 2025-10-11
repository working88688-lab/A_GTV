<script setup lang="ts">
import itemIcon1 from '~/assets/images/home/rankings/icon1.png'
import itemIcon2 from '~/assets/images/home/rankings/icon2.png'
import itemIcon3 from '~/assets/images/home/rankings/icon3.png'
import { Rankings } from '~/types'

const props = defineProps<{
  data: any[]
}>()

const icons = [itemIcon1, itemIcon2, itemIcon3]
const titleColor = ['#ff852c', '#8dbdff']
</script>

<template>
  <dx-x-list v-if="props.data.length" :scrollbar="false">
    <div class="king-list-wrapper">
      <div
        v-for="(item, index) in props.data"
        :key="item.id"
        class="king-item"
      >
        <dx-more-link :class="`w-full king-title-${index}`" :to="`/home/rankings?type=${item.type}`">
          <template #title>
            <b class="mr-1.5 text-2xl" :style="{ color: titleColor[index % 2] }">{{ item.name }}</b>
          </template>
        </dx-more-link>
        <!-- 达人榜 -->
        <template v-if="item.type === Rankings.USER">
          <div v-for="(el, j) in item.list" :key="el.id" class="user-item flex justify-between w-full">
            <dx-avatar :item="el" avatar-key="avatar_url" :size="1.44">
              <img class="rank-icon" :src="icons[j]">
            </dx-avatar>
            <div class="card-info flex flex-col justify-between">
              <div class="title">
                {{ el.nickname }}
              </div>
              <div class="text-sm text-base6">
                {{ `${el.videos_count}部作品 ` }}
                <span class="text-myellow">{{ el.coins_total }}G币</span>
              </div>
            </div>
          </div>
        </template>
        <!-- 剧集榜、热门榜 -->
        <template v-else>
          <dx-stack-link
            v-for="(el, j) in item.list"
            :id="el.id"
            :item="el"
            class="list-item mb-1.5 w-full items-center last:mb-0"
          >
            <dx-cover class="card-item-thumb mr-1" :poster="el[item.type === Rankings.GV ? 'cover_thumb_url' : 'image_url']">
              <img class="rank-icon" :src="icons[j]">
            </dx-cover>
            <div :class="`card-info text-sm type-${item.type}`">
              <h3 class="line-clamp-2 title">
                {{ el.title }}
              </h3>
              <!-- play_count -->
              <p v-if="item.type === Rankings.TV" class="text-base6">
                {{ `${el.tip} | ${$Utils.formatNumber(el.play_count)}次播放` }}
              </p>
              <p v-else class="text-base6 w-full">
                {{ $Utils.formatNumber(el.rating) }}次播放
              </p>
            </div>
          </dx-stack-link>
        </template>
      </div>
    </div>
  </dx-x-list>
</template>

<style lang="less" scoped>
.king-list-wrapper {
  display: flex;
  gap: 10px;

  :deep(.dx-more-link--title) {
    padding-left: 0;
  }

  .king-item {
    width: 268px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 12px;
    background-color: var(--bg-label);

    :deep(.dx-more-link--title::before) {
      display: none;
    }
    .rank-icon {
      position: absolute;
      left: 5px;
      top: 0;
      width: 18px;
      height: 24px;
    }

    .title {
      white-space: break-spaces;
      color: var(--dx-base13-color);
    }
  }
  .user-item {
    gap: 10px;

    &:last-child {
      margin-bottom: 75px;
    }

    .card-info {
      flex: 1;
    }
  }
  .list-item {
    display: flex;
    .card-item-thumb {
      position: relative;
      flex: 1;
      height: 73px;
    }

    .card-info {
      width: 84px;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      &.type-tv {
        width: 172px;
        align-items: flex-start;
      }
    }
  }
}
</style>
