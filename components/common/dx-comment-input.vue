<script setup lang="ts">
import type { AxiosCustomRequestConfig } from '@types'

import { onClickOutside } from '@vueuse/core'

const props = withDefaults(
  defineProps<{
    api?: any
    replyApi?: any
    params?: any
    placeholder?: string
    fixed?: boolean
    autoFocus?: boolean
    contentKey?: string
    axiosConfig?: AxiosCustomRequestConfig
    userKey?: string
  }>(),
  {
    fixed: true,
    autoFocus: true,
    contentKey: 'content',
    userKey: 'user',
  },
)

const emit = defineEmits<{
  close: []
  submit: []
  success: []
}>()

const model = defineModel<string>()
const reply = defineModel<any>('reply')

const _placeholder = computed(() => {
  return props.placeholder
    ? props.placeholder
    : reply.value?.[props.userKey]
      ? `回复：${reply.value?.[props.userKey]?.nickname}`
      : '善语结善缘，恶言伤人心'
})

const __ = useNuxtApp()
const [, bem] = createNamespace('comment-input')
const inputRef = ref()
const containerRef = ref()
const isFocus = ref(false)

const api
  = typeof props.api === 'string'
    ? __.$Api.createGtvApi({ url: props.api, method: 'post', axiosConfig: {
        showSuccess: true,
        ...(props.axiosConfig || {}),
      } })
    : props.api

const replyApi = typeof props.replyApi === 'string'
  ? __.$Api.createGtvApi({ url: props.replyApi, method: 'post', axiosConfig: {
      showSuccess: true,
      ...(props.axiosConfig || {}),
    } })
  : props.replyApi

async function onSubmit() {
  try {
    const _api = (reply.value?.[props.userKey] && replyApi) ? replyApi : api

    if (api) {
      if (!model.value) {
        return __.$Toast('请输入评论内容～')
      }

      _api({
        [props.contentKey]: model.value,
        ...props.params,
      })
        .then(() => {
          model.value = ''
          emit('success')
        })
    }
    else {
      emit('submit')
    }

    nextTick(() => {
      close()
    })
  }
  catch (error) {
    console.log('error: ', error)
  }
}

const classNames = computed(() => {
  return [
    bem({
      fixed: props.fixed,
    }),
  ]
})

onClickOutside(containerRef, (e) => {
  close()
})

function close() {
  emit('close')
  reply.value = {}
}

function onFocus() {
  nextTick(() => {
    isFocus.value = true
    setTimeout(() => {
      inputRef.value?.scrollIntoView()
      inputRef.value?.scrollIntoViewIfNeeded()
    }, 300)
  })
}

function onBlur() {
  isFocus.value = false
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <div ref="containerRef" class="comment-input-container" :class="classNames">
    <div class="flex items-center px-1 py-1">
      <div class="input-box">
        <van-icon name="edit" class="text-base4" />
        <input
          ref="inputRef"
          v-model="model"
          class="pl-0.5"
          type="text"
          :placeholder="_placeholder"
          @focus="onFocus"
          @blur="onBlur"
        >
      </div>

      <slot name="right" />
      <div class="flex-col-center ml-1 text-primary" @click="onSubmit">
        <nuxt-icon class="text-3xl" name="send" />
        <span class="text-sm">发送</span>
      </div>
    </div>
    <!-- <div class="van-safe-area-bottom" /> -->
  </div>
</template>

<style lang="postcss" scoped>
.comment-input-container {
  background-color: #2d2d2d;

  &--fixed {
    position: fixed;
    bottom: 0;
    right: 0;
    left: 0;
    top: 0;
    z-index: 99;
    display: flex;
    flex-direction: column;
  }
}
.input-box {
  display: flex;
  align-items: center;
  flex: 1;
  height: 1rem;
  border-radius: 6px;
  padding: 0 12px;
  background-color: var(--dx-search-tag-bg-color);
  img {
    width: 0.25rem;
    height: auto;
    margin-right: 10px;
  }

  input {
    border: none;
    flex: 1;
    background-color: transparent;
    font-size: 12px;
    /* color: #333; */
  }

  input::placeholder {
    color: var(--dx-base3-color);
  }
}
</style>
