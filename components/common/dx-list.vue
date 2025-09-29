<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-11-16 11:10:36
 * @Description: 通用列表
-->
<script setup lang="ts">
import type { EmptyProps, ListInstance } from 'vant'

const props = withDefaults(
  defineProps<{
    pullup?: () => Promise<any>
    pullDownRefresh?: () => Promise<any>
    isEmpty?: boolean
    isEnd?: boolean // 是否已经加载结束
    isReady?: boolean // 是否准备好列表内容
    emptyTip?: string
    loadingTip?: string
    endText?: string // 结束提示语
    fullLoading?: boolean // 是否全屏展示loading
    emptySize?: EmptyProps['imageSize']
    showEnd?: boolean
    showEmpty?: boolean
    disabled?: boolean
    center?: boolean
    disabledRefresh?: boolean
  }>(),
  {
    pullup: undefined,
    pullDownRefresh: undefined,
    isEmpty: false,
    emptyTip: '什么都没有，好空虚啊',
    loadingTip: '正在获取数据',
    isEnd: false,
    endText: '~~我也是有底线的~~',
    isReady: true,
    fullLoading: false,
    emptySize: () => ['8.6rem', '5rem'],
    showEnd: true,
    showEmpty: true,
    disabled: false,
    center: false,
  },
)

const loading = defineModel('loading', { type: Boolean, default: false })
const refreshing = defineModel('refreshing', { type: Boolean, default: false })
const isError = ref(false)
const errorText = ref('')
const wrapperRef = ref()
const placeholderRef = ref()

const listRef = useTemplateRef<ListInstance>('list')

const show_custom_loading = computed(() => {
  return loading.value && !refreshing.value && (props.isEmpty || !props.isReady || !props.pullup)
})

function setErrorMessage(error: any) {
  isError.value = true
  const msg = error?.msg ?? error?.message ?? error?.toString()
  errorText.value = msg ? `${msg}，点击重新加载` : '请求失败，点击重新加载'
}

function _refresh() {
  props.pullDownRefresh?.().catch(setErrorMessage).finally(() => {
    refreshing.value = false
  })
}

function scrollTo(top: number) {
  wrapperRef.value.scrollTop = top
}
function scrollToEnd() {
  placeholderRef.value.scrollIntoView({
    block: 'end',
  })
}

function getScrollTop() {
  return wrapperRef.value?.scrollTop
}
function _load() {
  loading.value = true
  props
    .pullup?.()
    .catch(setErrorMessage)
    .finally(() => {
      nextTick(() => {
        loading.value = false
      })
    })
}

usePosition(wrapperRef)

function check() {
  listRef.value?.check()
}

defineExpose({
  getScrollTop,
  scrollTo,
  scrollToEnd,
  check,
  wrapperRef
})
</script>

<template>
  <div
    ref="wrapperRef"
    class="scroller"
    :class="{ 'is-loading': show_custom_loading, 'is-empty': props.isEmpty && center }"
  >
    <van-pull-refresh
      v-model="refreshing"
      class="scroller-refresh"
      loading-text="正在获取数据"
      :disabled="!props.pullDownRefresh || props.disabledRefresh"
      @refresh="_refresh"
    >
      <template #pulling>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="arrow-down" />
          下拉可刷新页面
        </div>
      </template>
      <template #loosing>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="arrow-up" />
          释放即可刷新
        </div>
      </template>
      <div
        v-show="show_custom_loading"
        class="loading-container"
        data-loading="1"
        :class="{
          'is-full': props.fullLoading,
        }"
      >
        <van-loading size="24px" class="loading-icon" type="spinner" />
        <span class="loading-text">{{ props.loadingTip }}</span>
      </div>
      <van-list
        ref="list"
        v-model:error="isError"
        class="dx-custom-list"
        :disabled="props.disabled || !props.pullup"
        :loading="loading"
        :immediate-check="false"
        :error-text="errorText"
        :finished="props.isEnd"
        @load="_load"
      >
        <slot />
        <template #loading>
          <div v-show="!refreshing && !show_custom_loading" class="loading-container">
            <van-loading size="24px" class="loading-icon" type="spinner" />
            <span class="loading-text">{{ props.loadingTip }}</span>
          </div>
        </template>

        <template #finished>
          <slot v-if="props.isEnd && !props.isEmpty && showEnd && !refreshing" name="finished">
            <dx-end-tip :tip="props.endText" />
          </slot>
        </template>

        <dx-empty
          v-if="props.isEmpty && !loading && !refreshing && showEmpty"
          :image-size="emptySize"
          :description="isError ? '' : props.emptyTip"
        >
          <template #empty>
            <slot name="empty" />
          </template>
        </dx-empty>

        <div ref="placeholderRef" class="custom-list-placeholder" />
      </van-list>
    </van-pull-refresh>
  </div>
</template>

<style lang="postcss" scoped>
.scroller-refresh {
  min-height: 100%;
}
.scroller {

  --van-loading-spinner-color: var(--color-scroller);
  --van-loading-text-color: var(--color-scroller);
  --van-pull-refresh-head-text-color: var(--color-scroller);
  -webkit-overflow-scrolling: touch;
  position: relative;
  z-index: auto;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  .loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 62px;
    &.is-full {
      position: fixed;
      left: 0;
      top: 0;
      right: 0;
      bottom: 0;
      height: auto;
    }
    .loading-text {
      margin-left: 4px;
      color: var(--color-scroller);
      font-size: 14px;
    }
  }

  .end-tip {
    text-align: center;
    padding: 8px 0 16px;
    color: #999;
  }
  .van-pull-refresh {
    overflow: visible;
  }

  &.is-empty {
    .scroller-refresh {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
