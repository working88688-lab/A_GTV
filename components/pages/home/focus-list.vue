<script setup lang="ts">
import type { UserInfo } from '~/types'

const props = defineProps<{
  items?: UserInfo[]
}>()

const { u: user } = storeToRefs(useUserStore())
</script>

<template>
  <div class="focusOn">
    <dx-link :to="`/user/follow?uuid=${user.uuid}`" class="focusOn-title mb-1">
      我的关注
      <van-icon name="arrow" />
    </dx-link>
    <div class="mb-1 flex">
      <div v-for="(item, index) in props.items" :key="index" class="focusOn-info">
        <dx-avatar class="focusOn-avatar" border :size="1.4" :item="item" />
        <span class="focusOn-name truncate text-sm">{{ item.nickname }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.focusOn-info {
  text-align: center;
}
.focusOn-avatar {
  margin-bottom: 4px;
}
.focusOn-name {
  max-width: 60px;
}
.focusOn {
  padding: 0 12px 4px;
  background-color: transparent;
  margin: 0px 0 4px;
  .focusOn-title {
    font-size: 0.4rem;
    display: flex;
    align-items: center;
    img {
      position: relative;
      top: 1px;
      margin-left: 10px;
      width: 0.15rem;
      height: auto;
    }
  }
}

.focusOn-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 1.8rem;

  .focusOn-avatarbox {
    width: 1.35rem;
    height: 1.35rem;
    margin-bottom: 6px;
    position: relative;

    .focusOn-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: relative;
      z-index: 1;
      border: 2px solid #cbcbcb;
      border-radius: 1rem;
      box-sizing: border-box;
    }

    .focusOn-chuang {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 0.5rem;
      height: 0.5rem;
      z-index: 2;
    }
  }

  p {
    color: var(--dx-title-color);
    font-size: 0.35rem;
    max-width: 1.6rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
