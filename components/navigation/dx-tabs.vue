<script setup lang="ts">
import type { TabsInstance } from 'vant'
import { useDebounceFn, useEventListener } from '@vueuse/core'

const props = defineProps<{
  theme?: 'button' | 'line'
  center?: boolean
  static?: boolean
  nav?: boolean
  stopPropagation?: boolean
  gap?: string
}>()

const [name, bem] = createNamespace('tabs')
const tabsRef = ref<TabsInstance>()
const resize_handler = useDebounceFn(() => {
  tabsRef.value?.resize()
}, 100)

const classNames = computed(() => {
  return [bem({ center: props.center, static: props.static, nav: props.nav, theme: props.theme })]
})
useEventListener(window, 'resize', resize_handler)

function handle_touch_move(event: Event) {
  event.stopPropagation()
}

if (props.stopPropagation) {
  onMounted(() => {
    tabsRef.value?.$el.addEventListener('touchmove', handle_touch_move)
  })

  onBeforeUnmount(() => {
    tabsRef.value?.$el.removeEventListener('touchmove', handle_touch_move)
  })
}

defineExpose({
  tabsRef,
})
</script>

<template>
  <van-tabs
    ref="tabsRef"
    lazy-render
    swipeable
    animated
    :line-width="props.theme === 'line' ? 12 : 0"
    :line-height="props.theme === 'line' ? 4 : 0"
    :shrink="center"
    v-bind="$attrs"
    :class="classNames"
  >
    <template #nav-left>
      <slot name="nav-left" />
    </template>
    <template #nav-right>
      <slot name="nav-right" />
    </template>
    <template #nav-bottom>
      <slot name="nav-bottom" />
    </template>

    <slot />
  </van-tabs>
</template>

<style lang="postcss">
.dx-tabs {
  display: flex;
  flex-direction: column;
  --van-tabs-line-height: 28px;

  .van-tabs__wrap {
    margin-bottom: v-bind(gap);
  }
  .van-tab {
    padding: 0 12px;
  }
  &:not(.dx-tabs--static) {
    height: 100%;
  }
  &__button > .van-tabs__wrap {
    --van-tabs-line-height: 36px;
    margin: 0 12px 12px;
    background-color: var(--van-button-line-bg) !important;
    border-radius: 50px !important;
    .van-tab {
      padding: 0;
      font-size: 14px;
      z-index: 2;
      height: var(--van-tabs-line-height) !important;
      width: var(--van-button-line-width) !important;
      color: var(--dx-base3-color);
      .van-tab__text {
        font-weight: normal !important;
        padding: 4px 16px;
        font-size: 13px;
        line-height: 22px;
      }
    }
    .van-tabs__line {
      border-radius: 50px !important;
      width: 33% !important;
      height: var(--van-tabs-line-height) !important;
      bottom: initial;
    }
    .van-tabs__nav {
      padding-left: 0;
      padding-right: 0;
    }
    .van-tab--active {
      border-radius: 50px;
      .van-tab__text {
        color: #fff;
        background: var(--dx-light-blue-color);
        border-radius: 16px;
      }
    }
  }
  &--center {
    & > .van-tabs__wrap {
      .van-tabs__nav {
        justify-content: center;
        align-items: flex-start;
      }
    }
  }

  &--nav {
    --van-tabs-line-height: 50px;
  }
  .van-tabs__nav--line {
    padding-bottom: 0;
  }
  .van-tab__text {
    font-size: 16px;
    white-space: nowrap;
  }
  &:not(.dx-tabs--static) .van-tabs__content {
    flex: 1;
    overflow: hidden;
  }
  &:not(.dx-tabs--static) .van-tab__panel {
    height: 100%;
  }
  &--bottom {
    .van-tabs__wrap {
      margin-bottom: 8px;
    }
  }

  .van-tabs__wrap {
    background-color: transparent;
  }
  .van-tabs__nav {
    align-items: flex-start;
    background-color: transparent;
  }
  .van-tab--active {
    .van-tab__text {
      font-weight: 500;
    }
  }

  &.text-lg > .van-tabs__wrap {
    .van-tab__text {
      font-size: 17px;
    }
  }
  &.text-medium > .van-tabs__wrap {
    .van-tab__text {
      font-size: 15px;
    }
  }
  &.text-normal > .van-tabs__wrap {
    .van-tab__text {
      font-size: 14px;
    }
  }

  &.text-sm > .van-tabs__wrap {
    .van-tab__text {
      font-size: 12px;
    }
  }

  &.text-mini > .van-tabs__wrap {
    .van-tab__text {
      font-size: 13px;
    }
  }

  &.first-no-padding > .van-tabs__wrap {
    .van-tab:first-child {
      margin-left: -8px;
    }
  }

  .van-tab--active {
    transform: scale(1.1);
    .van-tab__text {
      font-weight: 500;
    }
  }
  .van-tabs__line {
    background-color: var(--van-tab-active-text-color) !important;
    bottom: 0;
  }
}
</style>
