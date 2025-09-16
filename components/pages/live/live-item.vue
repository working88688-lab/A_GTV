<script setup lang="ts">
import type { VideoItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: VideoItem
  }>(),
  {
    item: () => ({}) as unknown as VideoItem,
  },
)
const router = useRouter()

// 详情页跳转
function navigateToDetail(item: any) {
  router.push(`/live/detail?id=${item.id}`)
}
</script>

<template>
  <video-item
    :item="item"
    :is-link="false"
    @click="navigateToDetail(item)"
  >
    <template #icon>
      <div class="live-icon flex-center">
        <i />
        <span>直播中</span>
      </div>
    </template>
  </video-item>
</template>

<style lang="less" scoped>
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
