<script setup lang="ts">
import type { LiveItem } from '~/types/live-type'

const props = withDefaults(
  defineProps<{
    item: LiveItem
    replace?: boolean
    showTop?: boolean
    isLink?: boolean
    type?: 0 | 1 | 2
    hideInfo?: boolean
  }>(),
  {
    item: () => ({}) as unknown as LiveItem,
    replace: false,
    showTop: true,
    isLink: false,
    type: 1,
    hideInfo: false,
  },
)
const router = useRouter()

// 详情页跳转
function navigateToDetail(item: any) {
  router.push(`/live/detail?id=${item.id}`)
}
</script>

<template>
  <dx-stack-link
    :id="props.item.id"
    :item="item"
    :replace="replace"
    :is-link="isLink"
    class="flex w-full flex-col items-center"
    @click="navigateToDetail(item)"
  >
    <dx-cover class="card-item-thumb" :poster="item.show === 'off' ? item.thumb : item.cover">
      <dx-pay-type
        v-if="item.type === 1 || item.type === 2"
        :coins="item.coins"
        class="absolute"
      />
      <div class="live-icon flex-center">
        <i />
        <span>
          {{ item.show === 'off' ? '已下线' : '直播中'}}
        </span>
      </div>
    </dx-cover>
    <div class="card-right-info flex flex-col justify-around text-base text-base3">
      <div class="video-title line-clamp-2 text-base">
        {{ item.username }}
      </div>
      <div v-if="!hideInfo" class="flex items-center text-sm text-base3">
        <div class="flex items-center">
          <img class="size-[18px] mr-0.5" src="~/assets/images/home/video-views.png">
          {{ $Utils.formatNumber(item.view_count) }}
        </div>
        <!-- <div class="ml-auto flex items-center">
          {{ item.duration_str }}
        </div> -->
      </div>
    </div>
  </dx-stack-link>
</template>

<style lang="less" scoped>
.card-item-thumb {
  width: 100%;
  height: 94px;

  .video_top {
    position: absolute;
    right: 0.13rem;
    top: 4px;

    img {
      width: 32px;
      height: 0.4rem;
    }
  }
}
.card-right-info {
  width: 100%;

  .video-title {
    color: var(--dx-video-title-color);
    margin: 4px 0 7.5px;
    line-height: 1.5;
    /* height: 39px; */
  }
}

.live-icon {
  position: absolute;
  top: 4px;
  left: 4px;
  height: 16px;
  gap: 4px;
  padding: 5px;
  border-radius: 12px;
  background-color: rgba(0, 0, 0, 0.6);

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #d641ff;
  }

  span {
    font-size: 9px;
  }
}
</style>
