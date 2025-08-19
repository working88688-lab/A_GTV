<script setup lang="ts">
import type { RankUser } from '~/types'

const props = withDefaults(
  defineProps<{
    item: RankUser
    index: number
    type?: number
  }>(),
  {
    item: () => ({}) as any,
    index: 0,
    type: 1,
  },
)
</script>

<template>
  <div class="RankItem">
    <div class="RankItem-left">
      <span>{{ index + 1 }}</span>
      <dx-avatar :item="item" />
      <div class="RankItem-left-name">
        <slot name="item">
          <p>{{ item.name }}</p>
          <span class="text-base3">{{ type === 1 ? `加入${item.num}人` : item.date }}</span>
        </slot>
      </div>
    </div>

    <slot name="right">
      <dx-link :to="`/user/fan-group?id=${item.id}`">
        <div
          class="RankItem-btn"
          :class="{
            'RankItem-btn-join': item.hasJoin,
          }"
        >
          {{ item.hasJoin ? '已加入' : '加入粉丝团' }}
        </div>
      </dx-link>
    </slot>
  </div>
</template>

<style lang="less" scoped>
.RankItem {
  display: flex;
  align-items: center;
  padding: 0.3rem 0.6rem;
  .RankItem-left {
    display: flex;
    align-items: center;
    flex: 1;
    & > span {
      // color: var(--dx-base1-color);
      font-size: 0.4rem;
      margin-right: 10px;
    }
    .RankItem-left-name {
      margin-left: 6px;
      display: flex;
      flex-direction: column;
      p {
        // color: var(--dx-title-color);
        font-size: 0.4rem;
        max-width: 4.5rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      span {
        font-size: 0.3rem;
      }
    }
  }
  .RankItem-btn {
    width: 2.2rem;
    height: 0.7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.3rem;
    border-radius: 0.4rem;
    background-image: linear-gradient(to right, red, #f13e5d);
  }
  .RankItem-btn-join {
    background-color: rgba(255, 255, 255, 0.1);
    background-image: none;
  }
}
</style>
