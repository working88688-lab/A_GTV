<script setup lang="ts">
import type { MyInfo, UserInfo } from '~/types'

type Union = MyInfo | UserInfo
const props = withDefaults(
  defineProps<{
    item: Union
    isFollow?: 0 | 1 | boolean
    buttonProps?: any
  }>(),
  {
    item: () => ({}) as unknown as Union,
    isFollow: 1,
    buttonProps: () => ({}),
  },
)

const emit = defineEmits<{
  follow: [e: Union]
}>()
function onFollow(e: any) {
  emit('follow', e)
}
</script>

<template>
  <div class="user-item-default py-1">
    <div class="flex flex-1 items-center">
      <dx-avatar :item="props.item" :size="1.1" box-class="icon" />
      <router-link :to="`/user?uuid=${props.item?.uuid}`" class="info">
        <div class="title">
          {{ props.item?.nickname }}
        </div>

        <slot name="desc" :item="item">
          <div class="subtitle">
            <span>{{ $Utils.formatNumber(item.followed_count) }}粉丝</span>
            <span class="mx-1">-</span>
            <span>{{ $Utils.formatNumber(item.videos_count) }}视频</span>
          </div>
        </slot>
      </router-link>
    </div>
    <slot name="right">
      <dx-btn-follow
        :attention="props.item.is_follow"
        :uid="item?.uuid"
        symbol="+"
        @success="onFollow"
      >
        <template #default="{ text, follow }">
          <dx-button
            class="btn"
            :class="{
              'light-color': follow,
            }"
            color=""
            v-bind="buttonProps"
          >
            {{ text }}
          </dx-button>
        </template>
      </dx-btn-follow>
    </slot>
  </div>
</template>

<style lang="postcss" scoped>
.user-item-default {
  display: flex;
  align-items: center;
  /* --van-button-primary-background: var(--dx-red-color);
  --van-button-primary-border-color: var(--dx-red-color); */
  .icon {
    margin-right: 0.3rem;
  }

  .info {
    .title {
      font-size: 15px;
    }

    .subtitle {
      display: flex;
      margin-top: 0.1rem;
      font-size: 0.3rem;
      color: var(--dx-font-color);
    }
  }

  .btn {
    min-width: 64px;
    padding: 0 0.3rem;
    font-size: 0.3rem;
    height: 32px;
    line-height: 32px;
    border: 0;
    &.light-color {
      color: var(--dx-base4-color);
      background: var(--dx-search-tag-bg-color);
    }
  }
}
</style>
