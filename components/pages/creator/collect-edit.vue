<script setup lang="ts">
import type { CollectItem } from '~/types'

const props = defineProps<{
  item: CollectItem
  isEdit?: boolean
}>()

const router = useRouter()
const dynamicStore = useDynamicStore()

function navigate() {
  if (!props.isEdit) {
    dynamicStore.update_cache(CACHE_KEY.COLLECT, props.item)
    router.push(`/user/add-collect?id=${props.item.id}&title=编辑合集`)
  }
}
</script>

<template>
  <div @click="navigate" class="heji_card block">
    <div class="heji_warp">
      <div class="heji_name text-4xl font-bold">
        <p>{{ item.title }}</p>
      </div>
      <div class="heji_num mt-0.5 text-base3">
        <van-icon class="mr-0.5" name="points" size="0.5rem" />
        共{{ item.count }}个视频
      </div>
    </div>
    <dx-image :src="item.image" />
  </div>
</template>

<style lang="postcss" scoped>
.heji_card {
  width: 100%;
  height: 5.253rem;
  border-radius: 0.23rem;
  overflow: hidden;
  background: #72422e;
  position: relative;

  .heji_warp {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: rgba(0, 0, 0, 0.5);

    .heji_name {
      color: #fbedd3;
      text-align: center;
    }

    .heji_num {
      font-size: 0.427rem;
      display: flex;
      flex-direction: row;
      align-items: center;

      img {
        width: 0.4rem;
        height: auto;
        margin-right: 0.23rem;
      }
    }
  }
}
</style>
