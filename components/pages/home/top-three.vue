<script setup lang="ts">
import type { RankUser } from '~/types'

const props = defineProps<{
  data: any[]
}>()
</script>

<template>
  <div class="flex-center gap-1 px-0.5">
    <dx-link :to="`/user?uuid=${data[1]?.uuid}`" class="fansRank-oneToThree-item">
      <div class="fansRank-oneToThree-avatar">
        <div
          :style="{ width: '1.2rem', height: '1.2rem', borderColor: '#ccdce3' }"
          class="fansRank-oneToThree-avatar-border"
        >
          <dx-avatar :item="data[1]" :size="1.2" />
        </div>
        <img class="fansRank-oneToThree-avatar-num" src="~/assets/images/home/icon_worker_two.png">
      </div>
      <div class="fansRank-oneToThree-join">
        <slot name="item2" :item="data[1]">
          <p>{{ data[1]?.name }}</p>
          <span class="text-primary">加入{{ data[1]?.num }}人</span>
        </slot>
      </div>
    </dx-link>
    <dx-link :to="`/user?uuid=${data[0]?.uuid}`" class="fansRank-oneToThree-item fansRank-big">
      <div class="fansRank-oneToThree-avatar">
        <div :style="{ width: '1.4rem', height: '1.4rem' }" class="fansRank-oneToThree-avatar-border">
          <dx-avatar :size="1.4" :item="data[0]" />
        </div>
        <img class="fansRank-oneToThree-avatar-num" src="~/assets/images/home/icon_worker_one.png">
      </div>
      <div class="fansRank-oneToThree-join">
        <slot name="item1" :item="data[0]">
          <p>{{ data[0]?.name }}</p>
          <span class="text-primary">加入{{ data[0]?.num }}人</span>
        </slot>
      </div>
    </dx-link>
    <dx-link :to="`/user?uuid=${data[2]?.uuid}`" class="fansRank-oneToThree-item">
      <div class="fansRank-oneToThree-avatar">
        <div
          :style="{ width: '1.2rem', height: '1.2rem', borderColor: '#ffb585' }"
          class="fansRank-oneToThree-avatar-border"
        >
          <dx-avatar :size="1.2" :item="data[2]" />
        </div>
        <img class="fansRank-oneToThree-avatar-num" src="~/assets/images/home/icon_worker_three.png">
      </div>
      <div class="fansRank-oneToThree-join">
        <slot name="item3" :item="data[2]">
          <p>{{ data[2]?.name }}</p>
          <span class="text-primary">加入{{ data[2]?.num }}人</span>
        </slot>
      </div>
    </dx-link>
  </div>
</template>

<style lang="postcss" scoped>
.fansRank-oneToThree-item {
  width: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.3rem 0 0;
  position: relative;
  z-index: 1;
  height: 140px;
  background-color: var(--dx-search-tag-bg-color);
  .fansRank-oneToThree-avatar {
    display: flex;
    flex-direction: column;
    align-items: center;
    .fansRank-oneToThree-avatar-border {
      border: 3px solid #ffdd71;
      border-radius: 50%;
      position: relative;
      z-index: 1;
      box-sizing: content-box;
    }
    .fansRank-oneToThree-avatar-num {
      width: 70%;
      height: auto;
      position: relative;
      z-index: 2;
      top: -0.3rem;
    }
  }
  .fansRank-oneToThree-fansBg {
    width: 3rem;
    height: auto;
    position: relative;
    z-index: 1;
  }
  .fansRank-oneToThree-join {
    position: absolute;
    bottom: 0.3rem;
    right: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    & > p {
      font-size: 0.4rem;
      max-width: 80%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    & > span {
      font-size: 0.35rem;
    }
  }
}
.fansRank-big {
  width: 3.4rem;
  z-index: 3;
  height: 180px;
  .fansRank-oneToThree-fansBg {
    width: 3.6rem;
  }
  .fansRank-oneToThree-join {
    bottom: 0.8rem;
  }
}
</style>
